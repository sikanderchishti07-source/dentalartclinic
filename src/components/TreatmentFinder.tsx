import { useState } from "react";
import { DOCTORS, FINDER_OPTIONS } from "../data/content";
import { FINDER_ICONS, IconArrow, IconClock, IconTooth } from "./icons";
import { Eyebrow, Reveal } from "./ui";

export default function TreatmentFinder({ onBook }: { onBook: (service: string) => void }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = FINDER_OPTIONS.find((o) => o.id === selectedId) ?? null;
  const doctor = selected ? DOCTORS.find((d) => d.name === selected.doctor) ?? null : null;

  return (
    <section id="finder" className="relative overflow-hidden bg-white py-24 lg:py-28" aria-label="Smart treatment finder">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(238,248,252,0.95),transparent_65%)]"
      />
      <div className="relative mx-auto grid max-w-[1240px] gap-14 px-6 lg:grid-cols-12">
        {/* Intro */}
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Smart appointment booking</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
              What are you
              <br />
              looking for?
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-[44ch] text-[15.5px] leading-[1.8] text-mist">
              Tell us what's on your mind and we'll map the fastest path — the right
              treatment, the right specialist, and a booking in under a minute.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <p className="mt-8 flex items-center gap-3 text-[13px] font-medium text-mist">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-frost text-medical">
                <IconTooth className="h-4.5 w-4.5" />
              </span>
              7 common reasons patients visit us — choose one to begin.
            </p>
          </Reveal>
        </div>

        {/* Finder */}
        <div className="lg:col-span-7">
          <Reveal delay={160}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3" role="listbox" aria-label="Choose a concern">
              {FINDER_OPTIONS.map((option) => {
                const Icon = FINDER_ICONS[option.icon];
                const isActive = option.id === selectedId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(isActive ? null : option.id)}
                    className={`group flex flex-col items-start gap-3 rounded-xl border p-5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-navy bg-navy text-white shadow-[0_20px_44px_-20px_rgba(8,59,92,0.6)]"
                        : "border-line bg-white text-ink hover:-translate-y-1 hover:border-medical/40 hover:shadow-[0_18px_36px_-22px_rgba(8,59,92,0.3)]"
                    }`}
                  >
                    <Icon
                      className={`h-6 w-6 transition-colors duration-300 ${
                        isActive ? "text-aqua" : "text-medical"
                      }`}
                    />
                    <span className="font-display text-[14.5px] font-bold leading-tight">
                      {option.label}
                    </span>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
                        isActive ? "text-sky-soft/70" : "text-mist/70"
                      }`}
                    >
                      {option.duration}
                    </span>
                  </button>
                );
              })}

              {/* Hint tile */}
              <div className="hidden items-center justify-center rounded-xl border border-dashed border-medical/30 bg-frost/50 p-5 text-center sm:flex">
                <p className="text-[12.5px] leading-relaxed text-mist">
                  Not sure?
                  <br />
                  <span className="font-semibold text-medical">Start with a consultation.</span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Recommendation panel */}
          <div className="mt-6 min-h-[168px]" aria-live="polite">
            {selected ? (
              <div
                key={selected.id}
                className="fade-swap flex flex-col gap-6 rounded-[20px] border border-medical/20 bg-ice p-7 sm:flex-row sm:items-center"
              >
                {doctor && (
                  <img
                    src={doctor.img}
                    alt=""
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-full border-2 border-white object-cover object-top shadow-md"
                  />
                )}
                <div className="flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-medical">
                    Recommended path
                  </p>
                  <h3 className="mt-1.5 font-display text-[19px] font-bold tracking-tight text-navy">
                    {selected.service}
                    <span className="mx-2 text-line">·</span>
                    <span className="text-medical">{selected.doctor}</span>
                  </h3>
                  <p className="mt-1.5 max-w-[58ch] text-[13.5px] leading-relaxed text-mist">
                    {selected.note}
                  </p>
                  <p className="mt-2.5 inline-flex items-center gap-2 text-[12px] font-semibold text-mist">
                    <IconClock className="h-3.5 w-3.5 text-medical" /> Typical time: {selected.duration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBook(selected.service)}
                  className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-medical px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-medical-deep hover:shadow-[0_14px_30px_-12px_rgba(22,119,168,0.7)]"
                >
                  Book this treatment
                  <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            ) : (
              <div className="fade-swap flex items-center justify-center gap-3 rounded-[20px] border border-dashed border-line bg-frost/40 p-7">
                <IconTooth className="h-5 w-5 text-medical/60" />
                <p className="text-[14px] font-medium text-mist">
                  Select a concern above — your recommended treatment and specialist will appear here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
