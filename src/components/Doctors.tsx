import { useState } from "react";
import { DOCTORS } from "../data/content";
import { IconArrow } from "./icons";
import { Eyebrow, Reveal } from "./ui";

export default function Doctors({ onBook }: { onBook: (service?: string) => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="doctors" className="relative overflow-hidden bg-ice py-24 lg:py-32" aria-label="Our specialists">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-32 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(221,243,250,0.8),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-[1240px] px-6">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <Reveal>
              <Eyebrow>Our specialists</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
                Meet Our Specialists
              </h2>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <p className="max-w-[52ch] text-[15.5px] leading-[1.8] text-mist lg:justify-self-end">
              Our board-certified dentists bring decades of combined expertise — and genuine
              care — to every patient interaction. Treatment is led by a specialist, never
              delegated.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {DOCTORS.map((doctor, i) => {
            const isOpen = expanded === doctor.name;
            return (
              <Reveal key={doctor.name} delay={i * 120} className={i === 1 ? "lg:mt-10" : ""}>
                <article className="group h-full overflow-hidden rounded-[20px] border border-line bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-medical/25 hover:shadow-[0_32px_60px_-32px_rgba(8,59,92,0.35)]">
                  <div className="relative overflow-hidden">
                    <img
                      src={doctor.img}
                      alt={`Portrait of ${doctor.name}, ${doctor.role} at DentalArtCare`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/4.4] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/55 to-transparent"
                    />
                    <p className="absolute bottom-4 left-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/95">
                      {doctor.role}
                    </p>
                  </div>

                  <div className="p-7">
                    <h3 className="font-display text-[21px] font-bold tracking-tight text-navy">
                      {doctor.name}
                    </h3>
                    <p className="mt-1 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-medical">
                      {doctor.credentials}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Areas of expertise">
                      {doctor.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-frost px-3 py-1 text-[11.5px] font-semibold text-medical-deep"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="border-l-2 border-sky-soft pl-4 pt-4 text-[13.5px] leading-[1.75] text-mist">
                          {doctor.bio}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : doctor.name)}
                        className="group/btn inline-flex items-center gap-2 text-[13.5px] font-semibold text-medical transition-colors hover:text-medical-deep"
                      >
                        {isOpen ? "Hide Profile" : "View Profile"}
                        <IconArrow
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            isOpen ? "-rotate-90" : "group-hover/btn:translate-x-1"
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onBook()}
                        className="text-[13.5px] font-semibold text-navy/70 underline-offset-4 transition-colors hover:text-medical hover:underline"
                      >
                        Book a visit
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-14 flex flex-col items-center gap-3 text-center">
            <p className="text-[14.5px] text-mist">
              Want to meet the full team and discuss your case in person?
            </p>
            <button
              type="button"
              onClick={() => onBook()}
              className="group inline-flex items-center gap-2.5 font-display text-[15px] font-bold text-medical transition-colors hover:text-medical-deep"
            >
              Book a consultation
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
