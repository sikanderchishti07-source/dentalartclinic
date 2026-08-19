import { useState } from "react";
import { JOURNEY_STEPS } from "../data/content";
import { IconCheck, IconRoute } from "./icons";
import { Eyebrow, Reveal } from "./ui";

export default function Journey() {
  const [active, setActive] = useState(0);
  const step = JOURNEY_STEPS[active];

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-white py-24 lg:py-32"
      aria-label="Personalized treatment journey"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-16 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(238,248,252,0.95),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-[1240px] px-6">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>Personalized treatment journey</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
              After your consultation, your whole journey lives in one timeline.
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-[56ch] text-[15.5px] leading-[1.8] text-mist">
              Every patient receives a digital treatment timeline — records, plans, milestone
              photos and reminders in one place. Tap a stage to see what you'll receive.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Stage selector */}
          <div className="lg:col-span-6">
            <ol className="relative space-y-3">
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-[27px] top-8 w-px bg-line"
              />
              {JOURNEY_STEPS.map((s, i) => {
                const isActive = i === active;
                const isPast = i < active;
                return (
                  <Reveal key={s.num} delay={i * 90}>
                    <li>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-expanded={isActive}
                        className={`group relative z-10 flex w-full items-start gap-5 rounded-[16px] border p-5 text-left transition-all duration-400 ${
                          isActive
                            ? "border-medical/30 bg-frost shadow-[0_20px_44px_-28px_rgba(8,59,92,0.35)]"
                            : "border-transparent hover:border-line hover:bg-ice"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-display text-[12.5px] font-extrabold transition-all duration-300 ${
                            isActive
                              ? "pulse-dot border-medical bg-medical text-white"
                              : isPast
                                ? "border-medical/40 bg-white text-medical"
                                : "border-line bg-white text-mist"
                          }`}
                        >
                          {isPast ? <IconCheck className="h-4 w-4" /> : s.num}
                        </span>
                        <span className="flex-1">
                          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span
                              className={`font-display text-[16.5px] font-bold tracking-tight transition-colors duration-300 ${
                                isActive ? "text-navy" : "text-ink/80 group-hover:text-navy"
                              }`}
                            >
                              {s.title}
                            </span>
                            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-medical/70">
                              {s.when}
                            </span>
                          </span>
                          <span
                            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <span className="block min-h-0 overflow-hidden">
                              <span className="block pt-2 text-[13.5px] leading-[1.7] text-mist">
                                {s.desc}
                              </span>
                            </span>
                          </span>
                        </span>
                      </button>
                    </li>
                  </Reveal>
                );
              })}
            </ol>
          </div>

          {/* Timeline card */}
          <Reveal delay={240} className="lg:col-span-6">
            <div className="relative flex h-full flex-col rounded-[22px] border border-line bg-ice p-7 sm:p-9">
              <div className="flex items-center justify-between gap-4">
                <p className="flex items-center gap-2.5 font-display text-[15.5px] font-bold text-navy">
                  <IconRoute className="h-5 w-5 text-medical" />
                  Your treatment timeline
                </p>
                <span className="rounded-full bg-sky-soft px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-medical">
                  Digital · Always with you
                </span>
              </div>

              <div className="relative mt-8 flex-1">
                <div aria-hidden="true" className="absolute bottom-4 left-[13px] top-2 w-px bg-line" />
                <div
                  aria-hidden="true"
                  className="absolute left-[13px] top-2 w-px bg-medical transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ height: `${(active / (JOURNEY_STEPS.length - 1)) * 100}%` }}
                />
                <ol className="space-y-7">
                  {JOURNEY_STEPS.map((s, i) => {
                    const done = i <= active;
                    const isCurrent = i === active;
                    return (
                      <li key={s.num} className="relative flex gap-5">
                        <span
                          className={`relative z-10 mt-0.5 flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 ${
                            isCurrent
                              ? "border-medical bg-medical text-white"
                              : done
                                ? "border-medical/60 bg-white text-medical"
                                : "border-line bg-white text-transparent"
                          }`}
                        >
                          {done && <IconCheck className="h-3.5 w-3.5" />}
                          {isCurrent && (
                            <span className="pulse-dot absolute inset-0 rounded-full" aria-hidden="true" />
                          )}
                        </span>
                        <div className={`transition-opacity duration-500 ${done ? "opacity-100" : "opacity-45"}`}>
                          <p className="flex flex-wrap items-baseline gap-x-2.5">
                            <span className={`font-display text-[14.5px] font-bold ${isCurrent ? "text-navy" : "text-ink/75"}`}>
                              {s.title}
                            </span>
                            <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-mist">
                              {s.when}
                            </span>
                          </p>
                          {isCurrent && (
                            <ul key={s.num} className="fade-swap mt-2.5 flex flex-wrap gap-2" aria-label="What you receive at this stage">
                              {s.deliverables.map((d) => (
                                <li
                                  key={d}
                                  className="rounded-full border border-medical/25 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-medical-deep"
                                >
                                  {d}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <p className="mt-8 border-t border-line pt-5 text-[12.5px] leading-relaxed text-mist">
                Currently viewing: <span className="font-bold text-navy">{step.title}</span> — part of
                the digital journey every DentalArtCare patient receives after their consultation.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
