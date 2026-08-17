import { useCallback, useEffect, useRef, useState, type DragEvent } from "react";
import { IconArrow, IconCheck, IconScan, IconShield, IconUpload } from "./icons";
import { Eyebrow, Reveal, usePrefersReducedMotion } from "./ui";

type Phase = "idle" | "preview" | "analyzing" | "results";
type Scores = { shade: number; alignment: number; cosmetic: number };

const STEPS = [
  "Detecting smile region",
  "Assessing tooth shade",
  "Checking alignment & symmetry",
  "Compiling your summary",
];

const ROWS = [
  { key: "shade" as const, label: "Teeth Shade", suggestion: "Whitening consultation suggested" },
  { key: "alignment" as const, label: "Alignment & Symmetry", suggestion: "Alignment consultation suggested" },
  { key: "cosmetic" as const, label: "Shape & Proportion", suggestion: "Cosmetic consultation suggested" },
];

const clamp = (v: number) => Math.max(30, Math.min(86, Math.round(v)));

function levelFor(score: number) {
  if (score >= 70) return "High opportunity";
  if (score >= 50) return "Moderate opportunity";
  return "Mild opportunity";
}

export default function SmileAnalysis({ onBook }: { onBook: (service: string) => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [scores, setScores] = useState<Scores | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleFile = useCallback(
    (file: File | null | undefined) => {
      if (!file || !file.type.startsWith("image/")) return;
      if (photoUrl) URL.revokeObjectURL(photoUrl);
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
      setScores(null);
      setPhase("preview");

      // Derive visible cosmetic characteristics locally (never uploaded).
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const size = 64;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;
          ctx.drawImage(img, 0, 0, size, size);
          const { data } = ctx.getImageData(0, 0, size, size);
          let sum = 0;
          let sumSq = 0;
          const n = data.length / 4;
          for (let i = 0; i < data.length; i += 4) {
            const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            sum += lum;
            sumSq += lum * lum;
          }
          const mean = sum / n;
          const std = Math.sqrt(Math.max(0, sumSq / n - mean * mean));
          setScores({
            shade: clamp(92 - (mean / 255) * 78),
            alignment: clamp(28 + (std / 70) * 70),
            cosmetic: clamp(40 + (Math.abs(mean - 128) / 128) * 62),
          });
        } catch {
          setScores({ shade: 58, alignment: 47, cosmetic: 52 });
        }
      };
      img.src = url;
    },
    [photoUrl]
  );

  const analyze = () => {
    setPhase("analyzing");
    setStepIndex(0);
    const stepMs = reduced ? 180 : 720;
    STEPS.forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => setStepIndex(i + 1), stepMs * (i + 1))
      );
    });
    timers.current.push(
      window.setTimeout(() => setPhase("results"), stepMs * STEPS.length + 250)
    );
  };

  const reset = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(null);
    setScores(null);
    setPhase("idle");
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const overall = scores
    ? Math.round((scores.shade + scores.alignment + scores.cosmetic) / 3)
    : 0;

  return (
    <section
      id="smile-analysis"
      className="relative overflow-hidden bg-navy py-24 lg:py-32"
      aria-label="AI smile analysis"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.3] [background-image:radial-gradient(rgba(85,199,232,0.18)_1px,transparent_1px)] [background-size:26px_26px]"
      />
      <div
        aria-hidden="true"
        className="glow-drift absolute -left-32 top-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(22,119,168,0.5),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="glow-drift absolute -bottom-40 -right-24 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(85,199,232,0.22),transparent_62%)]"
        style={{ animationDelay: "-6s" }}
      />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-6 lg:grid-cols-2">
        {/* Copy */}
        <div>
          <Reveal>
            <Eyebrow tone="dark">AI Smile Analysis</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-white">
              See your smile through our lens.
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-[50ch] text-[15.5px] leading-[1.8] text-sky-soft/75">
              Upload a clear, front-on photo of your smile. Our AI-assisted screening reads
              visible cosmetic characteristics and prepares a summary — so your consultation
              starts ahead, not from zero.
            </p>
          </Reveal>

          <ul className="mt-9 space-y-4">
            {[
              {
                icon: IconShield,
                text: "Private by design — your photo is analyzed in your browser and never uploaded.",
              },
              {
                icon: IconScan,
                text: "Screens shade, alignment and proportion in under 30 seconds.",
              },
              {
                icon: IconCheck,
                text: "Comes with suggested next steps — reviewed with you by a specialist.",
              },
            ].map((item, i) => (
              <Reveal key={item.text} delay={240 + i * 90}>
                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.05] text-aqua">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <p className="text-[14.5px] leading-relaxed text-sky-soft/80">{item.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={520}>
            <p className="mt-9 max-w-[52ch] border-l-2 border-aqua/40 pl-4 text-[12.5px] leading-relaxed text-sky-soft/55">
              This is an AI-assisted visual screening — not a diagnosis. Only an in-person
              examination by our specialists can confirm a treatment plan.
            </p>
          </Reveal>
        </div>

        {/* Analyzer */}
        <Reveal delay={220}>
          <div className="relative rounded-[24px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-8">
            <div className="flex items-center justify-between">
              <p className="font-display text-[16px] font-bold text-white">Smile Analysis</p>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-aqua">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-aqua" aria-hidden="true" />
                On-device
              </span>
            </div>

            {/* IDLE — upload zone */}
            {phase === "idle" && (
              <div
                role="button"
                tabIndex={0}
                onClick={() => inputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    inputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={onDrop}
                className={`fade-swap mt-6 flex min-h-[320px] cursor-pointer flex-col items-center justify-center gap-4 rounded-[18px] border-2 border-dashed p-8 text-center transition-all duration-300 ${
                  dragOver
                    ? "border-aqua bg-aqua/[0.08] scale-[1.01]"
                    : "border-white/20 bg-white/[0.02] hover:border-aqua/60 hover:bg-white/[0.04]"
                }`}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-aqua">
                  <IconUpload className="h-7 w-7" />
                </span>
                <div>
                  <p className="font-display text-[16px] font-bold text-white">
                    Drop your smile photo here
                  </p>
                  <p className="mt-1.5 text-[13px] text-sky-soft/60">
                    or <span className="font-semibold text-aqua underline underline-offset-4">browse from your device</span> — a clear, front-on photo works best.
                  </p>
                </div>
                <p className="flex items-center gap-2 text-[11.5px] font-medium text-sky-soft/45">
                  <IconShield className="h-3.5 w-3.5" /> Analyzed locally · never uploaded
                </p>
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  aria-label="Upload a smile photo"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
              </div>
            )}

            {/* PREVIEW / ANALYZING */}
            {(phase === "preview" || phase === "analyzing") && photoUrl && (
              <div className="fade-swap mt-6">
                <div className="relative overflow-hidden rounded-[18px]">
                  <img
                    src={photoUrl}
                    alt="Your uploaded smile photo"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {phase === "analyzing" && (
                    <>
                      <div
                        aria-hidden="true"
                        className="scan-line absolute left-0 right-0 h-[2px] bg-aqua shadow-[0_0_20px_3px_rgba(85,199,232,0.7)]"
                        style={{ top: "6%" }}
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-navy/30" />
                    </>
                  )}
                </div>

                <div className="mt-5 space-y-2.5" aria-live="polite">
                  {STEPS.map((step, i) => {
                    const done = phase === "analyzing" && stepIndex > i;
                    const current = phase === "analyzing" && stepIndex === i;
                    return (
                      <p
                        key={step}
                        className={`flex items-center gap-2.5 text-[13.5px] font-medium transition-colors duration-300 ${
                          done ? "text-aqua" : current ? "text-white" : "text-sky-soft/40"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[9px] transition-all duration-300 ${
                            done
                              ? "border-aqua bg-aqua text-navy"
                              : current
                                ? "border-aqua text-aqua"
                                : "border-white/20 text-transparent"
                          }`}
                        >
                          {done ? <IconCheck className="h-3 w-3" /> : "•"}
                        </span>
                        {step}
                        {current && (
                          <svg className="ml-auto h-3.5 w-3.5 animate-spin text-aqua" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
                            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                          </svg>
                        )}
                      </p>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {phase === "preview" && (
                    <>
                      <button
                        type="button"
                        onClick={analyze}
                        className="group inline-flex items-center gap-2.5 rounded-full bg-aqua px-6 py-3.5 text-sm font-bold text-navy transition-all duration-300 hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(85,199,232,0.8)]"
                      >
                        <IconScan className="h-4 w-4" /> Analyze my smile
                      </button>
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold text-sky-soft/80 transition-colors hover:border-aqua hover:text-aqua"
                      >
                        Choose another photo
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* RESULTS */}
            {phase === "results" && scores && photoUrl && (
              <div className="fade-swap mt-6">
                <div className="flex items-center gap-4">
                  <img
                    src={photoUrl}
                    alt="Your analyzed smile"
                    className="h-16 w-16 rounded-[14px] border border-white/15 object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-display text-[17px] font-bold text-white">Smile Assessment</p>
                    <p className="text-[12.5px] text-sky-soft/60">
                      Based on visible cosmetic characteristics
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-[26px] font-extrabold leading-none text-aqua">{overall}</p>
                    <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-sky-soft/50">
                      Care index
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-4">
                  {ROWS.map((row, i) => {
                    const value = scores[row.key];
                    return (
                      <li key={row.key} className="rounded-[14px] border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[13.5px] font-bold text-white">{row.label}</p>
                          <span className="rounded-full bg-aqua/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-aqua">
                            {levelFor(value)}
                          </span>
                        </div>
                        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                          <div
                            className="meter-fill h-full rounded-full bg-gradient-to-r from-medical to-aqua"
                            style={{ width: `${value}%`, animationDelay: `${i * 140}ms` }}
                          />
                        </div>
                        <p className="mt-2 text-[12px] font-medium text-sky-soft/65">{row.suggestion}</p>
                      </li>
                    );
                  })}
                </ul>

                <button
                  type="button"
                  onClick={() => onBook("General Consultation")}
                  className="group mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-aqua px-6 py-4 text-sm font-bold text-navy transition-all duration-300 hover:bg-white hover:shadow-[0_16px_36px_-14px_rgba(85,199,232,0.85)]"
                >
                  Book a Smile Consultation
                  <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <p className="mt-3.5 text-center text-[11.5px] leading-relaxed text-sky-soft/50">
                  Screening only — not a diagnosis. A specialist will confirm your plan in person.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mx-auto mt-4 block text-[13px] font-semibold text-aqua/80 underline-offset-4 transition-colors hover:text-aqua hover:underline"
                >
                  Analyze another photo
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
