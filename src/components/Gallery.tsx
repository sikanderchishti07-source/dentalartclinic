import { useState } from "react";
import { GALLERY } from "../data/content";
import BeforeAfter from "./BeforeAfter";
import { IconArrow, IconCheck } from "./icons";
import { Eyebrow, Reveal } from "./ui";

export default function Gallery({ onBook }: { onBook: (service?: string) => void }) {
  const [activeId, setActiveId] = useState(GALLERY[0].id);
  const active = GALLERY.find((g) => g.id === activeId) ?? GALLERY[0];

  return (
    <section id="gallery" className="relative bg-frost py-24 lg:py-32" aria-label="Before and after gallery">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <Reveal>
              <Eyebrow>Real results</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
                Real Results.
                <br />
                Confident Smiles.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <p className="max-w-[52ch] text-[15.5px] leading-[1.8] text-mist lg:justify-self-end">
              Every smile tells a story of renewed confidence. Drag the slider on any case to
              see the transformation for yourself.
            </p>
          </Reveal>
        </div>

        {/* Category tabs */}
        <Reveal delay={220}>
          <div
            className="mt-10 inline-flex max-w-full flex-wrap gap-1 rounded-full border border-line bg-white p-1.5"
            role="tablist"
            aria-label="Gallery categories"
          >
            {GALLERY.map((g) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={g.id === activeId}
                onClick={() => setActiveId(g.id)}
                className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all duration-300 ${
                  g.id === activeId
                    ? "bg-navy text-white shadow-sm"
                    : "text-mist hover:bg-frost hover:text-ink"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div key={active.id} className="fade-in-up mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BeforeAfter
              before={active.before}
              after={active.after}
              alt={`Before and after: ${active.title} result at DentalArtCare`}
              filtered={active.filtered}
              className="aspect-[16/10] rounded-[22px] shadow-[0_36px_70px_-38px_rgba(8,59,92,0.45)]"
            />
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-medical">
              Case — {active.label}
            </p>
            <h3 className="mt-3 font-display text-[26px] font-bold tracking-tight text-navy">
              {active.title}
            </h3>
            <ul className="mt-5 space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-soft text-medical">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                <p className="text-[14.5px] leading-relaxed text-ink/80">{active.result}</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-soft text-medical">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                <p className="text-[14.5px] leading-relaxed text-ink/80">
                  Planned digitally and delivered by a specialist
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-soft text-medical">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                <p className="text-[14.5px] leading-relaxed text-ink/80">
                  Comfort-first pacing with attentive aftercare
                </p>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => onBook()}
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-medical px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-medical-deep hover:shadow-[0_14px_30px_-12px_rgba(22,119,168,0.7)]"
            >
              Start your transformation
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <p className="mt-6 text-[12px] leading-relaxed text-mist/80">
              Imagery is illustrative of typical treatment outcomes. Your plan is always
              personalised.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
