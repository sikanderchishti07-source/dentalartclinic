import { TRUST_STATS } from "../data/content";
import { CountUp, Reveal, Stars } from "./ui";

export default function TrustStrip() {
  return (
    <section
      aria-label="Trusted care and advanced expertise"
      className="relative border-y border-line bg-ice"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-12 lg:py-14">
        <Reveal>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-mist">
            Trusted Care <span className="mx-2 text-medical">·</span> Advanced Expertise
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {TRUST_STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 110}
              className={`flex flex-col items-center text-center lg:border-l lg:border-line ${
                i === 0 ? "lg:border-l-0" : ""
              }`}
            >
              <p className="font-display text-[32px] font-extrabold leading-none tracking-tight text-navy">
                <CountUp value={stat.value} decimals={stat.decimals ?? 0} suffix={stat.suffix ?? ""} />
              </p>
              {stat.stars && (
                <span className="mt-2">
                  <Stars />
                </span>
              )}
              <p className="mt-2.5 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-mist">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
