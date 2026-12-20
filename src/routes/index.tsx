import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { IMG } from "@/lib/assets";
import { submitAnswers } from "@/lib/submit.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hiii Poonam ! 💗" },
      { name: "description", content: "A little storybook made just for you." },
      { property: "og:title", content: "Hiii Poonam ! 💗" },
      { property: "og:description", content: "A little storybook made just for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Story,
});

type Answers = {
  birthday: string;
  favoriteFood: string;
  favoriteSongOrArtist: string;
  favoriteMovie: string;
  favoriteColor: string;
  perfectDay: string;
  selfRating: string;
  finalResponse: string;
};

const empty: Answers = {
  birthday: "",
  favoriteFood: "",
  favoriteSongOrArtist: "",
  favoriteMovie: "",
  favoriteColor: "",
  perfectDay: "",
  selfRating: "",
  finalResponse: "",
};

const SWATCHES = ["#f4b6c2", "#ffd8b1", "#fff1a8", "#c9e4c5", "#bfdcf0", "#d9c8f0", "#f08a7e", "#e8d9c4"];

function Story() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(empty);
  const [burst, setBurst] = useState(0);
  const set = (k: keyof Answers) => (v: string) => setA((p) => ({ ...p, [k]: v }));
  const go = (n: number) => {
    setStep(n);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden px-4 py-8 sm:py-12">
      <PetBubbles step={step} />
      {burst > 0 && <Rising key={burst} />}
      {step > 0 && (
        <div className="relative z-10">
          <Progress step={step} />
        </div>
      )}
      <div key={step} className="page-in relative z-10 mx-auto max-w-2xl">
        {step === 0 && (
          <Landing
            onOpen={() => {
              setBurst((b) => b + 1);
              setTimeout(() => go(1), 900);
            }}
          />
        )}
        {step === 1 && <PageOne a={a} set={set} next={() => go(2)} />}
        {step === 2 && <PageTwo a={a} set={set} back={() => go(1)} next={() => go(3)} />}
        {step === 3 && <PageThree a={a} set={set} back={() => go(2)} next={() => go(4)} />}
        {step === 4 && <PageFour a={a} set={set} back={() => go(3)} next={() => go(5)} />}
        {step === 5 && <Final a={a} set={set} back={() => go(4)} />}
      </div>
    </main>
  );
}

/* ---------- shared bits ---------- */

type PetBubbleConfig = {
  src: string;
  objectPosition: string;
  size: string;
  border: "pet-bubble" | "pet-bubble-pink";
  rotation: number;
  duration: string;
  delay: string;
  positions: readonly string[];
};

const PET_BUBBLES: readonly PetBubbleConfig[] = [
  {
    src: IMG.petDog,
    objectPosition: "50% 45%",
    size: "h-12 w-12 sm:h-[78px] sm:w-[78px] lg:h-[104px] lg:w-[104px]",
    border: "pet-bubble",
    rotation: -7,
    duration: "7.2s",
    delay: "0s",
    positions: [
      "top-2 left-2 sm:top-[10%] sm:left-[3%] lg:left-[6%]",
      "top-2 left-2 sm:top-[14%] sm:left-[4%] lg:left-[7%]",
      "top-2 left-2 sm:top-[12%] sm:left-[3%] lg:left-[5%]",
      "top-2 left-2 sm:top-[18%] sm:left-[4%] lg:left-[6%]",
      "top-2 left-2 sm:top-[11%] sm:left-[3%] lg:left-[7%]",
      "top-2 left-2 sm:top-[15%] sm:left-[4%] lg:left-[6%]",
    ],
  },
  {
    src: IMG.petCat1,
    objectPosition: "50% 24%",
    size: "h-12 w-12 sm:h-[72px] sm:w-[72px] lg:h-[94px] lg:w-[94px]",
    border: "pet-bubble-pink",
    rotation: 6,
    duration: "8.1s",
    delay: "-1.6s",
    positions: [
      "top-2 right-2 sm:top-[12%] sm:right-[3%] lg:right-[6%]",
      "top-2 right-2 sm:top-[18%] sm:right-[4%] lg:right-[7%]",
      "top-2 right-2 sm:top-[10%] sm:right-[3%] lg:right-[5%]",
      "top-2 right-2 sm:top-[14%] sm:right-[4%] lg:right-[6%]",
      "top-2 right-2 sm:top-[20%] sm:right-[3%] lg:right-[7%]",
      "top-2 right-2 sm:top-[12%] sm:right-[4%] lg:right-[6%]",
    ],
  },
  {
    src: IMG.petCat2,
    objectPosition: "58% 36%",
    size: "h-11 w-11 sm:h-[70px] sm:w-[70px] lg:h-[92px] lg:w-[92px]",
    border: "pet-bubble-pink",
    rotation: -5,
    duration: "7.8s",
    delay: "-3.1s",
    positions: [
      "bottom-2 left-2 sm:bottom-[14%] sm:left-[4%] lg:left-[7%]",
      "bottom-2 left-2 sm:bottom-[10%] sm:left-[3%] lg:left-[5%]",
      "bottom-2 left-2 sm:bottom-[18%] sm:left-[4%] lg:left-[7%]",
      "bottom-2 left-2 sm:bottom-[12%] sm:left-[3%] lg:left-[6%]",
      "bottom-2 left-2 sm:bottom-[16%] sm:left-[4%] lg:left-[5%]",
      "bottom-2 left-2 sm:bottom-[12%] sm:left-[3%] lg:left-[7%]",
    ],
  },
  {
    src: IMG.petCat3,
    objectPosition: "56% 24%",
    size: "h-11 w-11 sm:h-[74px] sm:w-[74px] lg:h-[98px] lg:w-[98px]",
    border: "pet-bubble",
    rotation: 8,
    duration: "8.6s",
    delay: "-2.3s",
    positions: [
      "bottom-2 right-2 sm:bottom-[12%] sm:right-[4%] lg:right-[7%]",
      "bottom-2 right-2 sm:bottom-[16%] sm:right-[3%] lg:right-[5%]",
      "bottom-2 right-2 sm:bottom-[10%] sm:right-[4%] lg:right-[7%]",
      "bottom-2 right-2 sm:bottom-[18%] sm:right-[3%] lg:right-[6%]",
      "bottom-2 right-2 sm:bottom-[12%] sm:right-[4%] lg:right-[6%]",
      "bottom-2 right-2 sm:bottom-[15%] sm:right-[3%] lg:right-[7%]",
    ],
  },
];

function PetBubbles({ step }: { step: number }) {
  const idx = Math.max(0, Math.min(step, 5));
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {PET_BUBBLES.map((pet, i) => (
        <div
          key={i}
          style={{
            ["--r" as string]: `${pet.rotation}deg`,
            ["--d" as string]: pet.duration,
            animationDelay: pet.delay,
          }}
          className={`absolute select-none opacity-80 sm:opacity-95 ${pet.border} ${pet.size} ${pet.positions[idx]}`}
        >
          <img
            src={pet.src}
            alt=""
            loading="eager"
            decoding="async"
            style={{ objectPosition: pet.objectPosition }}
            className="h-full w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

function Progress({ step }: { step: number }) {
  return (
    <div className="mx-auto mb-6 flex max-w-sm items-center justify-center gap-0.5 font-hand text-base text-primary sm:gap-1 sm:text-lg">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="flex items-center gap-0.5 sm:gap-1">
          <span className={i <= step ? "opacity-100" : "opacity-30"}>{i <= step ? "♥" : "♡"}</span>
          {i < 5 && <span className="opacity-40">──</span>}
        </span>
      ))}
    </div>
  );
}

function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-script text-xl text-coral sm:text-2xl ${className}`}>{children}</p>;
}

function Sticker({
  src,
  className,
  r = 6,
  alt = "",
  width,
  height,
}: {
  src: string;
  className: string;
  r?: number;
  alt?: string;
  width?: number;
  height?: number;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      style={{ ["--r" as string]: `${r}deg` }}
      className={`pointer-events-none absolute z-0 h-auto select-none object-contain float ${className}`}
    />
  );
}

function Framed({
  src,
  className,
  r = -6,
  width,
  height,
}: {
  src: string;
  className: string;
  r?: number;
  width?: number;
  height?: number;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div
      style={{ ["--r" as string]: `${r}deg` }}
      className={`pointer-events-none absolute z-0 overflow-hidden rounded-2xl border-2 border-ink bg-ink p-1 shadow-md float ${className}`}
    >
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full rounded-xl object-contain"
      />
    </div>
  );
}

function Doodles({ set = "flowers" }: { set?: "flowers" | "music" | "dreamy" }) {
  const items =
    set === "music"
      ? ["♪", "★", "♫", "✦", "♪", "☆"]
      : set === "dreamy"
        ? ["☁", "✿", "✦", "♡", "☁", "❀"]
        : ["✿", "☁", "★", "❀", "♡", "✈"];
  const pos = ["top-2 left-3", "top-6 right-5", "bottom-10 left-4", "bottom-4 right-8", "top-1/2 -left-2", "top-1/3 right-1"];
  return (
    <>
      {items.map((c, i) => (
        <span
          key={i}
          style={{ ["--r" as string]: `${(i % 2 ? 1 : -1) * 8}deg`, animationDelay: `${i * 0.4}s` }}
          className={`pointer-events-none absolute font-hand text-2xl float ${pos[i]} ${["text-primary", "text-sky", "text-sun", "text-lavender", "text-sage", "text-coral"][i]}`}
        >
          {c}
        </span>
      ))}
    </>
  );
}

function Card({ children, doodles }: { children: ReactNode; doodles?: "flowers" | "music" | "dreamy" }) {
  return (
    <section className="paper relative z-10 px-6 py-10 sm:px-10">
      <Doodles set={doodles ?? "flowers"} />
      <div className="relative">{children}</div>
    </section>
  );
}

function Field({ label, sub, children }: { label: ReactNode; sub?: string; children: ReactNode }) {
  return (
    <label className="mt-7 block">
      <span className="block font-hand text-xl text-foreground sm:text-2xl">{label}</span>
      {sub && <span className="block text-sm text-muted-foreground">{sub}</span>}
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Nav({ back, next, disabled, label = "Next →" }: { back?: (() => void) | undefined; next: () => void; disabled?: boolean; label?: string }) {
  return (
    <div className="mt-9 flex items-center justify-between gap-3">
      {back ? (
        <button type="button" onClick={back} className="sketch-btn-soft">
          ← Back
        </button>
      ) : (
        <span />
      )}
      <button type="button" onClick={next} disabled={disabled} className="sketch-btn">
        {label}
      </button>
    </div>
  );
}

function Rising({ chars = ["♥", "✿", "★", "♡", "✦", "❀"] }: { chars?: string[] }) {
  const bits = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        size: 16 + Math.random() * 22,
        c: chars[i % chars.length],
        color: ["text-primary", "text-coral", "text-sun", "text-lavender", "text-sky", "text-sage"][i % 6],
      })),
    [chars],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {bits.map((b, i) => (
        <span
          key={i}
          className={`rise absolute bottom-0 ${b.color}`}
          style={{ left: `${b.left}%`, animationDelay: `${b.delay}s`, fontSize: b.size }}
        >
          {b.c}
        </span>
      ))}
    </div>
  );
}

function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 2,
        dur: 3 + Math.random() * 3,
        c: ["♥", "✿", "★", "✦", "❀", "■", "●"][i % 7],
        color: ["text-primary", "text-coral", "text-sun", "text-lavender", "text-sky", "text-sage"][i % 6],
        size: 12 + Math.random() * 20,
      })),
    [],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {bits.map((b, i) => (
        <span
          key={i}
          className={`fall absolute top-0 ${b.color}`}
          style={{ left: `${b.left}%`, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s`, fontSize: b.size }}
        >
          {b.c}
        </span>
      ))}
    </div>
  );
}

type PageProps = { a: Answers; set: (k: keyof Answers) => (v: string) => void; back?: (() => void) | undefined; next?: (() => void) | undefined };

/* ---------- pages ---------- */

function Landing({ onOpen }: { onOpen: () => void }) {
  const [imgFailed, setImgFailed] = useState(false);
  return (
    <div className="relative pt-6 text-center">
      <Sticker src={IMG.pixel} width={512} height={512} className="-top-2 right-0 w-20 sm:-right-10 sm:w-24" r={8} />
      <h1 className="font-script text-6xl font-bold leading-tight text-primary sm:text-8xl">Hiii Poonam ! 💗</h1>
      <p className="mx-auto mt-4 max-w-md font-hand text-2xl text-foreground">
        There's something for you
      </p>
      <div className="relative mx-auto mt-8 w-full max-w-sm">
        {!imgFailed ? (
          <img
            src={IMG.doodle}
            width={800}
            height={799}
            loading="eager"
            decoding="async"
            onError={() => setImgFailed(true)}
            alt="A hand-drawn doodle of someone listening to music under a tree"
            className="paper h-auto w-full rotate-[-2deg] object-cover p-2"
          />
        ) : (
          <div className="paper flex aspect-square w-full rotate-[-2deg] items-center justify-center p-6 font-hand text-xl text-muted-foreground">
            🎧 A little doodle under a tree
          </div>
        )}
      </div>
      <Note className="mt-6">Okay okay… just give me a few minutes hehe.</Note>
      <button type="button" onClick={onOpen} className="sketch-btn mt-6 text-2xl">
        Open it 👀
      </button>
    </div>
  );
}

function PageOne({ a, set, next }: PageProps) {
  const ok = !!a.birthday && !isNaN(Date.parse(a.birthday)) && a.favoriteFood.trim() !== "";
  return (
    <div className="relative">
      <Sticker src={IMG.cabbageCat} width={335} height={512} className="-right-4 -top-16 w-20 sm:-right-16 sm:w-28" r={-7} />
      <Card>
        <h2 className="font-script text-4xl font-bold leading-tight text-primary sm:text-5xl">
          Lemme note down what you like
          <br />
          and what you dont hehe
        </h2>
        <p className="mt-2 text-muted-foreground">
          Purely for scientific research. Definitely not because I’m interested in you. 👀
        </p>
        <Field label="When is your birthday?" sub="(I won’t forget the date ever)">
          <input
            type="date"
            className="sketch-input"
            value={a.birthday}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => set("birthday")(e.target.value)}
          />
        </Field>
        <Field label="What is your fav food?" sub="(One that you’ll never share)">
          <input
            className="sketch-input"
            placeholder="Tell me the food I’m never allowed to touch…"
            value={a.favoriteFood}
            onChange={(e) => set("favoriteFood")(e.target.value)}
          />
        </Field>
        <Nav next={next!} disabled={!ok} />
      </Card>
    </div>
  );
}

function PageTwo({ a, set, back, next }: PageProps) {
  const [noted, setNoted] = useState(false);
  const ok = a.favoriteSongOrArtist.trim() !== "" && a.favoriteMovie.trim() !== "";
  useEffect(() => {
    if (!noted) return;
    const t = setTimeout(() => next!(), 1800);
    return () => clearTimeout(t);
  }, [noted, next]);
  if (noted)
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-center">
        <p className="pop font-script text-4xl text-primary sm:text-5xl">Noted. I’m judging your taste very respectfully. 👀</p>
      </div>
    );
  return (
    <div className="relative">
      <Framed src={IMG.bowCat} width={512} height={407} className="-left-3 -top-14 h-20 w-24 sm:-left-16 sm:h-24 sm:w-28" r={-8} />
      <Card doodles="music">
        <h2 className="font-script text-4xl font-bold text-primary sm:text-5xl">Okayyy, now we’re getting somewhere…</h2>
        <Field label="Which is your fav song or artist? 🎧">
          <input
            className="sketch-input"
            placeholder="Your current obsession counts."
            value={a.favoriteSongOrArtist}
            onChange={(e) => set("favoriteSongOrArtist")(e.target.value)}
          />
        </Field>
        <Field label="Which is your fav movie? 🎬" sub="The one you can recommend to me.">
          <input className="sketch-input" value={a.favoriteMovie} onChange={(e) => set("favoriteMovie")(e.target.value)} />
        </Field>
        <Nav back={back} next={() => setNoted(true)} disabled={!ok} />
      </Card>
    </div>
  );
}

function PageThree({ a, set, back, next }: PageProps) {
  const ok = a.favoriteColor.trim() !== "" && a.perfectDay.trim() !== "";
  const isHex = /^#[0-9a-f]{6}$/i.test(a.favoriteColor);
  return (
    <div className="relative">
      <Sticker src={IMG.baba} width={444} height={512} className="-bottom-10 -right-4 w-20 sm:-right-20 sm:w-28" r={6} />
      <Card doodles="dreamy">
        <h2 className="font-script text-4xl font-bold text-primary sm:text-5xl">Okay, final round…</h2>
        <Field label="Your fav colour? 🎨">
          <div className="flex flex-wrap items-center gap-2">
            {SWATCHES.map((c) => (
              <button
                key={c}
                type="button"
                aria-label={c}
                onClick={() => set("favoriteColor")(c)}
                style={{ background: c }}
                className={`h-9 w-9 rounded-full border-2 border-ink transition-transform hover:scale-110 ${a.favoriteColor === c ? "scale-125" : ""}`}
              />
            ))}
            <input
              type="color"
              aria-label="Pick any colour"
              value={isHex ? a.favoriteColor : "#f4b6c2"}
              onChange={(e) => set("favoriteColor")(e.target.value)}
              className="h-9 w-12 cursor-pointer rounded-lg border-2 border-ink bg-transparent"
            />
          </div>
          <input
            className="sketch-input mt-3"
            placeholder="…or type a colour name"
            value={a.favoriteColor}
            onChange={(e) => set("favoriteColor")(e.target.value)}
          />
          {a.favoriteColor && (
            <div className="pop mt-3 flex items-center gap-3">
              <span
                className="inline-block h-12 w-20 rounded-[60%_40%_55%_45%/50%_60%_40%_50%] border-2 border-ink"
                style={{ background: a.favoriteColor }}
              />
              <Note>noted 👀</Note>
            </div>
          )}
        </Field>
        <Field label="What is the idea of a perfect day for you? 🌷">
          <textarea
            rows={5}
            className="sketch-input resize-none"
            placeholder="Describe the kind of day that makes you forget to check your phone…"
            value={a.perfectDay}
            onChange={(e) => set("perfectDay")(e.target.value)}
          />
        </Field>
        <Nav back={back} next={next!} disabled={!ok} />
      </Card>
    </div>
  );
}

function PageFour({ a, set, back, next }: PageProps) {
  const [stage, setStage] = useState(a.selfRating ? 3 : 0);
  useEffect(() => {
    if (!a.selfRating || stage >= 3) return;
    const t = setTimeout(() => setStage((s) => s + 1), 1100);
    return () => clearTimeout(t);
  }, [a.selfRating, stage]);
  return (
    <div className="relative">
      <Sticker src={IMG.pixel} width={512} height={512} className="-left-4 -top-14 w-16 sm:-left-16 sm:w-24" r={-8} />
      <Card>
        <h2 className="text-center font-script text-5xl font-bold text-primary sm:text-6xl">Now rate yourself out of 10 !!!!</h2>
        <div className="mt-8 grid grid-cols-5 gap-3">
          {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((n, i) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                set("selfRating")(n);
                setStage(1);
              }}
              style={{ transform: `rotate(${((i * 7) % 11) - 5}deg)` }}
              className={`aspect-square rounded-[45%_55%_50%_50%/55%_45%_55%_45%] border-2 border-ink font-hand text-2xl transition-transform hover:scale-110 ${a.selfRating === n ? "bg-primary text-primary-foreground" : ["bg-peach", "bg-sky", "bg-sun", "bg-sage", "bg-lavender"][i % 5]}`}
            >
              {n}
            </button>
          ))}
        </div>
        {stage >= 1 && (
          <div className="mt-8 space-y-2 text-center">
            <p className="pop font-hand text-2xl">Hmmmm… interesting.</p>
            {stage >= 2 && <p className="pop font-hand text-2xl">Okay but you’re actually a 9/10.</p>}
            {stage >= 3 && (
              <>
                <p className="pop font-script text-3xl text-primary">Because I’m pretty sure I’m the one you need hehe. 🥲</p>
                <div className="pop text-5xl text-primary">♥</div>
                <Note>Yeah yeah, I said what I said.</Note>
              </>
            )}
          </div>
        )}
        <Nav back={back} next={next!} disabled={stage < 3} label="Continue 👀" />
      </Card>
    </div>
  );
}

function Final({ a, set, back }: PageProps) {
  const [result, setResult] = useState<"" | "yes" | "think">(
    a.finalResponse.startsWith("YES") ? "yes" : a.finalResponse ? "think" : "",
  );
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [lastSentChoice, setLastSentChoice] = useState<"" | "yes" | "think">("");
  const [imgFailed, setImgFailed] = useState(false);

  const submitChoice = async (v: "yes" | "think") => {
    const label: "YES 🥹💗" | "Hmm… let me think 👀" =
      v === "yes" ? "YES 🥹💗" : "Hmm… let me think 👀";
    set("finalResponse")(label);
    setResult(v);
    if (status === "sending" || (status === "sent" && lastSentChoice === v)) return;
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await submitAnswers({
        data: { ...a, finalResponse: label, website: "" },
      });
      if (res?.ok) {
        setStatus("sent");
        setLastSentChoice(v);
      } else {
        setStatus("error");
        setErrorMsg(res?.error || "Could not deliver your answers right now. Please tap retry in a moment.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Could not deliver your answers right now. Please tap retry in a moment.");
    }
  };

  return (
    <div className="relative">
      {result === "yes" && (
        <>
          <Confetti />
          <Rising />
        </>
      )}
      <Card doodles="dreamy">
        <h2 className="font-script text-5xl font-bold text-primary sm:text-6xl">Okay Poonam…</h2>
        <p className="mt-1 font-hand text-2xl">I have one last question.</p>
        <div className="relative mx-auto mt-6">
          <span className="absolute -left-3 -top-4 text-3xl text-primary float">♥</span>
          <span className="absolute -right-2 -top-5 text-3xl text-sun float">✦</span>
          <span className="absolute -bottom-4 left-6 text-3xl text-lavender float">✿</span>
          <span className="absolute -bottom-5 right-10 text-3xl text-sky float">☁</span>
          {!imgFailed ? (
            <img
              src={IMG.bouquet}
              width={960}
              height={717}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              alt="A boy holding a bouquet behind his back for a girl"
              className="paper h-auto w-full p-2"
            />
          ) : (
            <div className="paper flex aspect-[4/3] w-full items-center justify-center p-6 font-hand text-xl text-muted-foreground">
              💐 Holding a bouquet just for you
            </div>
          )}
        </div>
        <Note className="mt-3 text-right">asking very politely 🫡</Note>
        <p className="mt-4 text-center font-script text-3xl leading-snug sm:text-4xl">
          I will never lie to you I promise , will you be my special girl ?
        </p>
        <Note className="mt-2">this took me way too long to make</Note>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          When you pick an answer, your responses will be sent privately to Ojasva&apos;s email. 💌
        </p>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          defaultValue=""
        />

        {result !== "yes" && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              disabled={status === "sending"}
              onClick={() => void submitChoice("yes")}
              className="sketch-btn text-2xl"
            >
              YES 🥹💗
            </button>
            <button
              type="button"
              disabled={status === "sending"}
              onClick={() => void submitChoice("think")}
              className="sketch-btn-soft"
            >
              Hmm… let me think 👀
            </button>
          </div>
        )}
        {result === "think" && (
          <p className="pop mt-6 text-center font-hand text-2xl">Fair enough… I’ll patiently wait 👀</p>
        )}
        {result === "yes" && (
          <div className="relative mt-8 space-y-2 text-center">
            <Sticker src={IMG.cabbageCat} width={335} height={512} className="-left-2 -top-6 w-16 sm:w-20" r={-8} />
            <Sticker src={IMG.baba} width={444} height={512} className="-right-2 -top-6 w-16 sm:w-20" r={8} />
            <p className="pop font-script text-6xl text-primary">YAYYYYY 😭💗</p>
            <p className="pop font-hand text-2xl">Okay, I’ll save you a seat.</p>
            <p className="pop font-hand text-2xl">Backseat officially reserved. 🫡</p>
          </div>
        )}
        {status === "sending" && (
          <p className="mt-4 text-center text-sm text-muted-foreground">Sending your answers…</p>
        )}
        {status === "sent" && (
          <p className="mt-4 text-center text-sm text-muted-foreground">Your answers have been sent safely 💗</p>
        )}
        {status === "error" && (
          <div className="mt-4 flex flex-col items-center gap-2 text-center">
            <p className="text-sm text-destructive">{errorMsg}</p>
            {result && (
              <button
                type="button"
                onClick={() => void submitChoice(result)}
                className="sketch-btn-soft text-base"
              >
                Retry sending
              </button>
            )}
          </div>
        )}
        <p className="mt-6 text-center font-hand text-xl text-foreground sm:text-2xl">
          Thank you for giving me your time :-)
        </p>
        {result !== "yes" && (
          <div className="mt-6">
            <button type="button" onClick={back} className="sketch-btn-soft">
              ← Back
            </button>
          </div>
        )}
      </Card>
    </div>
  );
}
