import { SERVICES } from "../data/content";
import { IconArrow, SERVICE_ICONS } from "./icons";
import { Eyebrow, Reveal } from "./ui";

export default function Services({ onBook }: { onBook: (service: string) => void }) {
  return (
    <section id="services" className="relative bg-frost py-24 lg:py-32" aria-label="Our services">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <Reveal>
              <Eyebrow>What we offer</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
                Complete Dental Care.
                <br />
                One Trusted Team.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <p className="max-w-[52ch] text-[15.5px] leading-[1.8] text-mist lg:justify-self-end">
              From routine cleanings to complete smile transformations, every treatment is
              delivered by a specialist — and tailored to your needs, your pace and your goals.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <Reveal key={service.name} delay={(i % 3) * 110}>
                <article className="group relative flex h-full flex-col rounded-xl border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-medical/30 hover:shadow-[0_28px_56px_-28px_rgba(8,59,92,0.3)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 rounded-t-xl bg-medical transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-ice text-medical transition-all duration-500 group-hover:border-medical group-hover:bg-medical group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-sm font-extrabold tracking-[0.14em] text-mist/45">
                      {service.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[19px] font-bold tracking-tight text-navy">
                    {service.name}
                  </h3>
                  <p className="mt-3 flex-1 text-[14px] leading-[1.75] text-mist">{service.desc}</p>
                  <button
                    type="button"
                    onClick={() => onBook(service.name)}
                    className="mt-6 inline-flex items-center gap-2 self-start text-[13.5px] font-semibold text-medical transition-colors hover:text-medical-deep"
                    aria-label={`Learn more about ${service.name} and book`}
                  >
                    Learn More
                    <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
