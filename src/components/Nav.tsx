import { useEffect, useState } from "react";
import { NAV_LINKS, CONTACT } from "../data/content";
import { IconArrow, IconClose, IconMenu, IconPhone, IconWhatsApp, LogoMark } from "./icons";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", "about", "services", "doctors", "gallery", "testimonials", "booking"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-white/85 shadow-[0_10px_36px_-22px_rgba(8,59,92,0.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1240px] items-center justify-between px-6 transition-all duration-500 ${
          scrolled ? "h-16" : "h-20 lg:h-[88px]"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label="DentalArtCare — home"
          onClick={() => setOpen(false)}
        >
          <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[-6deg]" />
          <span className="font-display text-[19px] font-bold tracking-tight text-navy">
            DentalArt<span className="text-medical">Care</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href.slice(1) ? "true" : undefined}
              className={`link-line text-[13.5px] font-medium transition-colors duration-300 ${
                active === link.href.slice(1)
                  ? "text-medical"
                  : "text-ink/65 hover:text-ink"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#booking"
            className="group hidden items-center gap-2 rounded-full bg-medical px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-300 hover:bg-medical-deep hover:shadow-[0_10px_24px_-10px_rgba(22,119,168,0.65)] lg:inline-flex"
          >
            Book Appointment
            <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy transition-colors hover:border-medical hover:text-medical lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            className="border-t border-line bg-white/95 px-6 pb-8 pt-4 backdrop-blur-xl"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line/70 py-4 font-display text-lg font-semibold text-ink transition-colors hover:text-medical"
                style={{ transitionDelay: `${i * 20}ms` }}
              >
                {link.label}
                <IconArrow className="h-4 w-4 text-mist" />
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-medical px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-medical-deep"
            >
              Book Appointment <IconArrow className="h-4 w-4" />
            </a>
            <div className="mt-5 flex items-center justify-center gap-6 text-sm font-medium text-mist">
              <a
                href={CONTACT.whatsappChat}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-medical"
              >
                <IconWhatsApp className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={`tel:+${CONTACT.whatsappNumber}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-medical"
              >
                <IconPhone className="h-4 w-4" /> {CONTACT.whatsappDisplay}
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
