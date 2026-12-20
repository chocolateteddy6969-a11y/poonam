import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ALLOWED_RESPONSES = ["YES 🥹💗", "Hmm… let me think 👀"] as const;

const schema = z.object({
  birthday: z
    .string()
    .trim()
    .max(50)
    .refine((v) => v === "" || !Number.isNaN(Date.parse(v)), "Invalid birthday"),
  favoriteFood: z.string().trim().max(500),
  favoriteSongOrArtist: z.string().trim().max(500),
  favoriteMovie: z.string().trim().max(500),
  favoriteColor: z.string().trim().max(100),
  perfectDay: z.string().trim().max(5000),
  selfRating: z
    .string()
    .trim()
    .max(10)
    .refine((v) => v === "" || (/^(10|[1-9])$/.test(v)), "Invalid self rating"),
  finalResponse: z.enum(ALLOWED_RESPONSES),
  website: z.string().max(0).optional(), // honeypot
});

export type SubmitResult = { ok: true } | { ok: false; error: string };

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const recentSubmissions = new Map<string, number>();
const DEDUPE_WINDOW_MS = 60_000;

function isDuplicateSubmission(key: string): boolean {
  const now = Date.now();
  for (const [k, ts] of recentSubmissions.entries()) {
    if (now - ts > DEDUPE_WINDOW_MS) recentSubmissions.delete(k);
  }
  const prev = recentSubmissions.get(key);
  if (prev && now - prev < DEDUPE_WINDOW_MS) return true;
  recentSubmissions.set(key, now);
  return false;
}

function formatTimestamp(date: Date): string {
  try {
    const ist = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone: "Asia/Kolkata",
    }).format(date);
    return `${ist} IST (${date.toISOString()})`;
  } catch {
    return date.toISOString();
  }
}

export const submitAnswers = createServerFn({ method: "POST" })
  .inputValidator((d) => schema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    // Drop honeypot hits silently.
    if (data.website) return { ok: true };

    const key = process.env["RESEND_API_KEY"];
    const to = process.env["RESEND_TO"];
    const from = process.env["RESEND_FROM"] || "Poonam Story <onboarding@resend.dev>";

    if (!key || !to) {
      console.error("Resend configuration missing: RESEND_API_KEY or RESEND_TO is not set");
      return {
        ok: false,
        error: "Email delivery is not configured right now. Please try again later.",
      };
    }

    const dedupeKey = `${data.birthday}|${data.favoriteFood}|${data.finalResponse}`;
    if (isDuplicateSubmission(dedupeKey)) {
      return { ok: true };
    }

    const timestamp = formatTimestamp(new Date());
    const rows: [string, string][] = [
      ["Birthday", data.birthday],
      ["Favourite food", data.favoriteFood],
      ["Favourite song / artist", data.favoriteSongOrArtist],
      ["Favourite movie", data.favoriteMovie],
      ["Favourite colour", data.favoriteColor],
      ["Perfect day", data.perfectDay],
      ["Self-rating", data.selfRating ? `${data.selfRating}/10` : ""],
      ["Final proposal response", data.finalResponse],
      ["Submitted at", timestamp],
    ];

    const html = `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8" /></head>
  <body style="margin:0;padding:24px;background:#fbf6f0;color:#463a33;font-family:Nunito,Segoe UI,Arial,sans-serif;">
    <div style="max-width:600px;margin:0 auto;background:#fffdf9;border:2px solid #463a33;border-radius:18px;padding:24px;">
      <h2 style="margin:0 0 16px;color:#d66d85;font-size:24px;">Poonam completed the questionnaire 💗</h2>
      <table style="width:100%;border-collapse:collapse;">
        ${rows
          .map(
            ([label, value]) => `
        <tr>
          <td style="padding:10px 12px 10px 0;vertical-align:top;font-weight:700;border-bottom:1px dashed #e2d5c8;width:38%;">${esc(label)}</td>
          <td style="padding:10px 0;vertical-align:top;border-bottom:1px dashed #e2d5c8;white-space:pre-wrap;">${esc(value || "-").replace(/\n/g, "<br/>")}</td>
        </tr>`,
          )
          .join("")}
      </table>
    </div>
  </body>
</html>`;

    const text = [
      "Poonam completed the questionnaire 💗",
      "",
      ...rows.map(([label, value]) => `${label}: ${value || "-"}`),
    ].join("\n");

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject: "Poonam completed the questionnaire 💗",
          html,
          text,
        }),
      });

      if (!res.ok) {
        recentSubmissions.delete(dedupeKey);
        console.error("Resend request failed with status", res.status);
        return {
          ok: false,
          error: "Could not deliver your answers right now. Please tap retry in a moment.",
        };
      }

      return { ok: true };
    } catch (e) {
      recentSubmissions.delete(dedupeKey);
      console.error("Resend request error", e instanceof Error ? e.message : "unknown");
      return {
        ok: false,
        error: "Could not deliver your answers right now. Please tap retry in a moment.",
      };
    }
  });
