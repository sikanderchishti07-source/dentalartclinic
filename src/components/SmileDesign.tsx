import { IMAGES } from "../data/content";
import { IconArrow, IconPlan, IconPrecision, IconScan, IconTooth } from "./icons";
import BeforeAfter from "./BeforeAfter";
import { Eyebrow, Reveal } from "./ui";

const POINTS = [
  {
    icon: IconPlan,
    title: "Personalized treatment planning",
    desc: "A plan built around your facial features, bite and goals.",
  },
  {
    icon: IconScan,
    title: "Digital smile design",
    desc: "Preview your new smile digitally before treatment begins.",
  },
  {
    icon: IconPrecision,
    title: "Modern techniques",
    desc: "Minimally invasive methods for comfort and longevity.",
  },
  {
    icon: IconTooth,
    title: "Natural-looking results",
    desc: "Shade, shape and translucency matched to you — never artificial.",
  },
];

export default function SmileDesign({ onBook }: { onBook: (service: string) => void }) {
  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32" aria-label="Smile transformation">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(221,243,250,0.7),transparent_65%)]"
      />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 px-6 lg:grid-cols-2">
        {/* Imagery */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 translate-x-5 translate-y-5 rounded-[22px] border border-medical/12"
            />
            <BeforeAfter
              before={IMAGES.veneers}
              after={IMAGES.veneers}
              alt="Before and after a porcelain veneer smile transformation at DentalArtCare"
              filtered
              className="relative aspect-[4/3] rounded-[22px] shadow-[0_36px_70px_-38px_rgba(8,59,92,0.45)]"
            />
            <p className="mt-4 text-center text-[12px] font-medium uppercase tracking-[0.18em] text-mist">
              Drag to compare · Veneer smile design case
            </p>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <Eyebrow>Signature treatment</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
              Smile Transformation
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-3 font-display text-[clamp(1.15rem,2vw,1.45rem)] font-bold leading-snug text-medical">
              Designed for Your Best Smile.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.8] text-mist">
              Your smile is planned like a work of art — measured, previewed and refined
              before treatment ever begins, so the result looks natural and feels
              unmistakably yours.
            </p>
          </Reveal>

          <ul className="mt-9 space-y-5">
            {POINTS.map((p, i) => (
              <Reveal key={p.title} delay={280 + i * 80}>
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-frost text-medical">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-bold text-ink">{p.title}</p>
                    <p className="mt-0.5 text-[13.5px] leading-relaxed text-mist">{p.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={620}>
            <button
              type="button"
              onClick={() => onBook("Porcelain Veneers")}
              className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-navy px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-medical hover:shadow-[0_16px_36px_-14px_rgba(22,119,168,0.7)]"
            >
              Explore Smile Design
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
