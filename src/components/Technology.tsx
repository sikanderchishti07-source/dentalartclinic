import { TECH_FEATURES } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

export default function Technology() {
  return (
    <section className="relative bg-white py-24 lg:py-32" aria-label="Technology">
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-6 lg:grid-cols-12">
        {/* Copy + features */}
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Our technology</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
              Modern Dentistry.
              <br />
              Powered by Precision.
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-[48ch] text-[15.5px] leading-[1.8] text-mist">
              Technology is never the show — it's the standard. Behind every comfortable
              visit is digital diagnostics, careful planning and instruments that let our
              specialists work gently and exactly.
            </p>
          </Reveal>

          <ol className="mt-10">
            {TECH_FEATURES.map((f, i) => (
              <Reveal key={f.num} delay={240 + i * 90}>
                <li className="group border-t border-line py-5 transition-colors last:border-b hover:bg-frost/60">
                  <div className="flex items-baseline gap-5 px-2">
                    <span className="font-display text-[13px] font-extrabold tracking-[0.14em] text-medical/60">
                      {f.num}
                    </span>
                    <div>
                      <h3 className="font-display text-[16.5px] font-bold text-ink">{f.title}</h3>
                      <p className="mt-1 max-w-[44ch] text-[13.5px] leading-relaxed text-mist">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Visual panel */}
        <Reveal delay={200} className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[24px] bg-navy shadow-[0_44px_90px_-40px_rgba(8,59,92,0.65)]">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(85,199,232,0.22)_1px,transparent_1px)] [background-size:26px_26px]"
            />
            <div
              aria-hidden="true"
              className="glow-drift absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(22,119,168,0.5),transparent_60%)]"
            />

            <div className="relative grid gap-8 p-8 sm:grid-cols-2 lg:p-12">
              <div className="relative flex min-h-[300px] items-center justify-center sm:col-span-2">
                <svg
                  viewBox="0 0 320 240"
                  className="h-auto w-full max-w-[420px]"
                  aria-hidden="true"
                  fill="none"
                >
                  <circle cx="160" cy="120" r="92" stroke="#1677A8" strokeOpacity="0.4" strokeDasharray="3 7" className="dash-flow" />
                  <circle cx="160" cy="120" r="64" stroke="#55C7E8" strokeOpacity="0.35" strokeDasharray="2 6" />
                  <path d="M160 62c-14-8-34-11-48 1-14 13-15 34-8 50 7 16 10 33 13 50 2 10 4 29 15 29 13 0 12-22 15-36 2-9 5-16 12-16s10 7 12 16c3 14 2 36 15 36 11 0 13-19 15-29 3-17 6-34 13-50 7-16 6-37-8-50-14-12-34-9-48-1Z" stroke="#DDF3FA" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M118 118h84" stroke="#55C7E8" strokeWidth="1.4" strokeDasharray="3 5" className="dash-flow" />
                  <path d="M160 40v16M160 184v16M78 120h16M226 120h16" stroke="#55C7E8" strokeOpacity="0.7" strokeWidth="1.4" />
                  <circle cx="160" cy="96" r="3" fill="#55C7E8" />
                  <path d="M166 90l22-18h34" stroke="#55C7E8" strokeOpacity="0.6" strokeWidth="1.2" />
                  <path d="M150 150l-26 20H92" stroke="#55C7E8" strokeOpacity="0.6" strokeWidth="1.2" />
                  <text x="226" y="66" fill="#DDF3FA" fontSize="10" fontFamily="Inter, sans-serif" letterSpacing="1.5">CROWN 0.2mm</text>
                  <text x="52" y="188" fill="#DDF3FA" fontSize="10" fontFamily="Inter, sans-serif" letterSpacing="1.5">ROOT CANAL</text>
                </svg>

                {/* Scan line */}
                <div
                  aria-hidden="true"
                  className="scan-line absolute left-[10%] right-[10%] h-px bg-aqua/80 shadow-[0_0_18px_2px_rgba(85,199,232,0.55)]"
                  style={{ top: "6%" }}
                />
              </div>

              {[
                { k: "3D Imaging", v: "Complete anatomical views" },
                { k: "Digital Smile Design", v: "Preview results before treatment" },
                { k: "Guided Procedures", v: "Measured to the millimetre" },
                { k: "Gentle Delivery", v: "Less invasive, faster healing" },
              ].map((chip, i) => (
                <div
                  key={chip.k}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-sm transition-colors duration-300 hover:border-aqua/40 hover:bg-white/[0.07]"
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  <p className="font-display text-[14.5px] font-bold text-white">{chip.k}</p>
                  <p className="mt-1 text-[12.5px] text-sky-soft/70">{chip.v}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
