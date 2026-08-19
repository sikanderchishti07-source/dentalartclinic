import { TESTIMONIALS } from "../data/content";
import { IconQuote } from "./icons";
import { Eyebrow, Reveal, Stars } from "./ui";

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

export default function Testimonials() {
  const [featured, ...rest] = TESTIMONIALS;

  return (
    <section id="testimonials" className="relative overflow-hidden bg-white py-24 lg:py-32" aria-label="Patient testimonials">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(238,248,252,0.95),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-[1240px] px-6">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>Patient stories</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
              Trusted by Our Patients
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 text-[15.5px] leading-[1.8] text-mist">
              Real stories from real patients who trusted us with their smiles.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Featured */}
          <Reveal className="lg:col-span-7" delay={140}>
            <figure className="relative flex h-full flex-col justify-between rounded-[22px] border border-line bg-ice p-9 transition-all duration-500 hover:border-medical/25 hover:shadow-[0_30px_60px_-34px_rgba(8,59,92,0.35)] lg:p-12">
              <IconQuote className="h-8 w-8 text-medical/70" />
              <blockquote className="mt-6">
                <p className="font-display text-[clamp(1.2rem,2.1vw,1.6rem)] font-semibold leading-[1.5] tracking-[-0.01em] text-navy">
                  “{featured.quote}”
                </p>
              </blockquote>
              <figcaption className="mt-9 flex items-center gap-4 border-t border-line pt-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-soft font-display text-[15px] font-extrabold text-medical">
                  {initials(featured.name)}
                </span>
                <div>
                  <p className="font-display text-[15.5px] font-bold text-ink">{featured.name}</p>
                  <p className="text-[12.5px] font-medium uppercase tracking-[0.12em] text-mist">
                    {featured.treatment}
                  </p>
                </div>
                <span className="ml-auto">
                  <Stars />
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5">
            {rest.map((t, i) => (
              <Reveal key={t.name} delay={200 + i * 100}>
                <figure className="flex h-full flex-col justify-between rounded-[18px] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-medical/25 hover:shadow-[0_24px_48px_-28px_rgba(8,59,92,0.3)]">
                  <div>
                    <Stars className="h-3 w-3" />
                    <blockquote className="mt-4">
                      <p className="text-[13.5px] leading-[1.75] text-ink/75">“{t.quote}”</p>
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-frost font-display text-[12px] font-extrabold text-medical">
                      {initials(t.name)}
                    </span>
                    <div>
                      <p className="font-display text-[13.5px] font-bold text-ink">{t.name}</p>
                      <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-mist">
                        {t.treatment}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
