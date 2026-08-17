import { CONTACT, HOURS, NAV_LINKS } from "../data/content";
import {
  IconArrow,
  IconClock,
  IconFacebook,
  IconInstagram,
  IconWhatsApp,
  LogoMark,
} from "./icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-ink text-white" aria-label="Footer">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[18vw] font-extrabold leading-none text-white/[0.025]"
      >
        DentalArtCare
      </p>

      <div className="relative mx-auto max-w-[1240px] px-6 pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-2.5" aria-label="DentalArtCare — back to top">
              <LogoMark className="h-9 w-9" />
              <span className="font-display text-[19px] font-bold tracking-tight">
                DentalArt<span className="text-aqua">Care</span>
              </span>
            </a>
            <p className="mt-5 max-w-[34ch] text-[14.5px] leading-[1.8] text-sky-soft/65">
              Exceptional dentistry. Thoughtfully delivered.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="DentalArtCare on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-sky-soft/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua hover:text-aqua"
              >
                <IconInstagram className="h-4.5 w-4.5" />
              </a>
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="DentalArtCare on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-sky-soft/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua hover:text-aqua"
              >
                <IconFacebook className="h-4.5 w-4.5" />
              </a>
              <a
                href={CONTACT.whatsappChat}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with DentalArtCare on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-sky-soft/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua hover:text-aqua"
              >
                <IconWhatsApp className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <nav className="lg:col-span-2" aria-label="Footer">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-aqua/80">Explore</p>
            <ul className="mt-5 space-y-3">
              {[...NAV_LINKS, { label: "Contact", href: "#booking" }].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[14px] font-medium text-sky-soft/70 transition-colors duration-300 hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-aqua/80">Contact</p>
            <ul className="mt-5 space-y-3.5 text-[14px]">
              <li>
                <a
                  href={`tel:+${CONTACT.whatsappNumber}`}
                  className="inline-flex items-center gap-2.5 font-medium text-sky-soft/70 transition-colors hover:text-white"
                >
                  <IconWhatsApp className="h-4 w-4 text-aqua/80" /> {CONTACT.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 font-medium text-sky-soft/70 transition-colors hover:text-white"
                >
                  <IconInstagram className="h-4 w-4 text-aqua/80" /> {CONTACT.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 font-medium text-sky-soft/70 transition-colors hover:text-white"
                >
                  <IconFacebook className="h-4 w-4 text-aqua/80" /> {CONTACT.facebookHandle}
                </a>
              </li>
              <li className="pt-1 text-[13px] leading-relaxed text-sky-soft/50">
                Exact clinic location & directions are shared with your booking confirmation.
              </li>
            </ul>
          </div>

          {/* Hours + CTA */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-aqua/80">
              Opening Hours
            </p>
            <ul className="mt-5 space-y-2.5 text-[14px]">
              {HOURS.map((h) => (
                <li key={h.days} className="flex items-center gap-2.5 text-sky-soft/70">
                  <IconClock className="h-4 w-4 shrink-0 text-aqua/80" />
                  <span>
                    <span className="font-semibold text-sky-soft/90">{h.days}</span>
                    <span className="mx-2 text-white/25">·</span>
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="#booking"
              className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-medical px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-aqua hover:text-navy"
            >
              Book Appointment
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-[12.5px] text-sky-soft/50">
            © 2026 DentalArtCare. All rights reserved.
          </p>
          <p className="text-[12.5px] font-medium tracking-wide text-sky-soft/50">
            Accepting new patients · Confirmations within 2 hours
          </p>
        </div>
      </div>
    </footer>
  );
}
