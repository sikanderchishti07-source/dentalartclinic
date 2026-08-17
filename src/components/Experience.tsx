import { EXPERIENCE_STEPS } from "../data/content";
import { Reveal } from "./ui";

export default function Experience() {
  return (
    <section className="relative bg-ice py-24 lg:py-28" aria-label="Patient experience">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-medical">
              <span className="h-px w-8 bg-medical/50" aria-hidden="true" />
              Your visit
              <span className="h-px w-8 bg-medical/50" aria-hidden="true" />
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
              Your Comfort Comes First
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 text-[15.5px] leading-[1.8] text-mist">
              Three simple steps — each one designed to keep you informed, comfortable and
              in control.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* Desktop connector */}
          <div
            aria-hidden="true"
            className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-gradient-to-r from-transparent via-medical/30 to-transparent lg:block"
          />
          {/* Mobile connector */}
          <div aria-hidden="true" className="absolute bottom-6 left-7 top-2 w-px bg-line lg:hidden" />

          <ol className="grid gap-12 lg:grid-cols-3 lg:gap-10">
            {EXPERIENCE_STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 140}>
                <li className="relative flex gap-6 lg:block lg:text-center">
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-medical/25 bg-white font-display text-[15px] font-extrabold text-medical shadow-[0_10px_24px_-12px_rgba(22,119,168,0.45)] lg:mx-auto">
                    {step.num}
                  </span>
                  <div className="lg:mt-6">
                    <h3 className="font-display text-[18px] font-bold tracking-tight text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-[36ch] text-[14px] leading-[1.75] text-mist lg:mx-auto">
                      {step.desc}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
