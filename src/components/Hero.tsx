import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { CONTACT, DOCTORS, IMAGES } from "../data/content";
import {
  IconArrow,
  IconCalendar,
  IconCheck,
  IconShield,
  IconTooth,
} from "./icons";
import { Reveal, Stars, usePrefersReducedMotion } from "./ui";
import { getClinicStatus, getNextSlotLabel } from "../utils/availability";

const ASSURANCES = ["No upfront payment", "Free rescheduling", "2-hour confirmation"];

export default function Hero() {
  const floatRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  const status = useMemo(() => getClinicStatus(now), [now]);
  const nextSlot = useMemo(() => getNextSlotLabel(now), [now]);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (floatRef.current) {
          const y = Math.min(window.scrollY, 700) * -0.045;
          floatRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section id="home" className="relative overflow-hidden bg-white" aria-label="Welcome">
      {/* Ambient background layers */}
      <div
        aria-hidden="true"
        className="glow-drift pointer-events-none absolute -top-56 right-[-18%] h-[880px] w-[880px] rounded-full bg-[radial-gradient(circle,rgba(85,199,232,0.16),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(221,243,250,0.75),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-[0.5] [background-image:linear-gradient(rgba(22,119,168,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(22,119,168,0.045)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <IconTooth
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-6 hidden h-72 w-72 text-frost lg:block"
      />
      <p
        aria-hidden="true"
        className="absolute right-5 top-1/2 hidden -translate-y-1/2 select-none text-[10px] font-bold uppercase tracking-[0.42em] text-mist/45 [writing-mode:vertical-rl] xl:block"
      >
        Patient-first dentistry · Est. 2015
      </p>

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-6 pb-20 pt-36 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-52">
        {/* Copy */}
        <div className="lg:col-span-6">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-medical backdrop-blur-sm">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-medical" aria-hidden="true" />
                Exceptional Dental Care
              </p>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/75 px-3.5 py-2 text-[11px] font-semibold text-ink/65 backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    status.open ? "bg-[#1F9D66]" : "bg-[#D9A13B]"
                  }`}
                />
                {status.label}
              </p>
            </div>
          </Reveal>

          <h1 className="mt-7 font-display text-[clamp(2.65rem,5.8vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-navy">
            <span className="mask-line" style={{ "--ld": "120ms" } as CSSProperties}>
              <span>Your Perfect Smile,</span>
            </span>
            <span className="mask-line" style={{ "--ld": "260ms" } as CSSProperties}>
              <span>
                <em className="not-italic text-medical">Thoughtfully</em> Designed.
              </span>
            </span>
          </h1>

          <Reveal delay={200}>
            <p className="mt-7 max-w-[47ch] text-[17px] leading-[1.75] text-mist">
              Advanced dentistry, experienced specialists, and a calm patient experience —
              all designed around your comfort and confidence.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="group inline-flex items-center gap-2.5 rounded-full bg-medical px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-medical-deep hover:shadow-[0_16px_36px_-14px_rgba(22,119,168,0.7)]"
              >
                Book Your Appointment
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center gap-2.5 rounded-full border border-ink/12 px-7 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:border-medical/50 hover:text-medical"
              >
                Explore Our Services
                <IconArrow className="h-4 w-4 rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          {/* Next-available availability pill */}
          <Reveal delay={400}>
            <div className="mt-8 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-full border border-line bg-white/85 py-2.5 pl-5 pr-2.5 shadow-[0_12px_32px_-20px_rgba(8,59,92,0.3)] backdrop-blur-sm">
              <IconCalendar className="h-4 w-4 text-medical" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-mist">
                Next available
              </span>
              <span className="font-display text-[14px] font-bold tracking-tight text-navy">
                {nextSlot}
              </span>
              <a
                href="#booking"
                className="rounded-full bg-sky-soft px-4 py-1.5 text-[12px] font-bold text-medical-deep transition-colors duration-300 hover:bg-medical hover:text-white"
              >
                Request slot
              </a>
            </div>
          </Reveal>

          {/* Proof bar */}
          <Reveal delay={480}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line pt-7">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2.5">
                  {DOCTORS.map((d) => (
                    <img
                      key={d.name}
                      src={d.img}
                      alt=""
                      loading="lazy"
                      className="h-10 w-10 rounded-full border-2 border-white object-cover object-top shadow-sm"
                    />
                  ))}
                </div>
                <p className="text-sm leading-snug text-mist">
                  <span className="font-display font-bold text-navy">10,000+ happy patients</span>
                  <br />
                  Trusted by families across the city
                </p>
              </div>
              <div aria-hidden="true" className="hidden h-9 w-px bg-line sm:block" />
              <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
                {ASSURANCES.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-[12.5px] font-medium text-mist">
                    <IconCheck className="h-3.5 w-3.5 shrink-0 text-medical" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Imagery */}
        <div className="relative lg:col-span-6">
          <div ref={floatRef} className="relative mx-auto max-w-[520px] will-change-transform">
            {/* Concentric arc identity */}
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              fill="none"
              className="absolute -right-14 -top-12 hidden h-64 w-64 text-medical/30 sm:block"
            >
              <circle
                cx="100"
                cy="100"
                r="96"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="2 7"
                className="dash-flow"
              />
              <circle cx="100" cy="100" r="72" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
            </svg>

            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full rounded-b-[26px] border border-medical/15"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -left-10 h-56 w-56 rounded-full bg-aqua/25 blur-3xl"
            />
            <figure className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[26px] shadow-[0_40px_80px_-40px_rgba(8,59,92,0.45)]">
              <img
                src={IMAGES.hero}
                alt="A DentalArtCare oral surgeon in a white medical coat standing confidently in the clinic's bright treatment suite"
                className="kenburns h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-transparent"
              />
              <figcaption className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-navy backdrop-blur-md">
                <IconShield className="h-3.5 w-3.5 text-medical" />
                Sterile · Certified protocols
              </figcaption>
            </figure>

            {/* Floating glass cards */}
            <Reveal delay={500} className="absolute -left-4 top-16 sm:-left-10">
              <div className="rounded-xl border border-white/60 bg-white/75 px-5 py-4 shadow-[0_18px_40px_-20px_rgba(8,59,92,0.35)] backdrop-blur-md">
                <p className="font-display text-2xl font-extrabold text-navy">4.9 / 5</p>
                <Stars />
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-mist">
                  Patient Satisfaction
                </p>
              </div>
            </Reveal>

            <Reveal delay={650} className="absolute -right-2 bottom-14 sm:-right-8">
              <div className="rounded-xl border border-white/60 bg-white/75 px-5 py-4 shadow-[0_18px_40px_-20px_rgba(8,59,92,0.35)] backdrop-blur-md">
                <p className="font-display text-2xl font-extrabold text-navy">10+ Years</p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-mist">
                  Clinical Excellence
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 lg:flex"
      >
        <span className="text-[9.5px] font-bold uppercase tracking-[0.32em] text-mist/60">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="scroll-hint-dot absolute left-0 top-0 h-2.5 w-px bg-medical" />
        </span>
      </div>
    </section>
  );
}
