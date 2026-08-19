import { ABOUT_POINTS, IMAGES } from "../data/content";
import { IconArrow, IconCheck } from "./icons";
import { Eyebrow, Reveal } from "./ui";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 lg:py-32" aria-label="About DentalArtCare">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-24 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(238,248,252,0.9),transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 px-6 lg:grid-cols-12 lg:gap-14">
        {/* Image */}
        <div className="relative lg:col-span-6">
          <Reveal className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-0 translate-x-6 translate-y-6 rounded-[22px] border border-medical/12"
            />
            <figure className="relative overflow-hidden rounded-[22px] shadow-[0_36px_70px_-38px_rgba(8,59,92,0.4)]">
              <img
                src={IMAGES.clinic}
                alt="The calm, light-filled treatment suite at DentalArtCare"
                loading="lazy"
                decoding="async"
                className="kenburns aspect-[6/5] w-full object-cover"
              />
            </figure>
            <figcaption className="absolute bottom-5 left-5 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy backdrop-blur-md">
              A clinic designed to feel calm
            </figcaption>
          </Reveal>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6">
          <Reveal>
            <Eyebrow>Care that feels different</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
              Clinical excellence doesn't have to feel clinical.
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.8] text-mist">
              Dental Art Care was built around a simple idea: clinical excellence does not
              have to feel cold. We keep our environment calm, our explanations honest, and
              our pacing respectful — especially for families balancing school and work
              schedules.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {ABOUT_POINTS.map((point, i) => (
              <Reveal key={point.title} delay={220 + i * 70}>
                <li className="flex gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-soft text-medical">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-bold text-ink">{point.title}</p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-mist">{point.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={620}>
            <a
              href="#doctors"
              className="group mt-11 inline-flex items-center gap-2.5 font-display text-[15px] font-bold text-medical transition-colors hover:text-medical-deep"
            >
              Discover DentalArtCare
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
