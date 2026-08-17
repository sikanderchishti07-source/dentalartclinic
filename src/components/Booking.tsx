import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { BOOKING_SERVICES, CONTACT, HOURS, TIME_SLOTS } from "../data/content";
import {
  IconArrow,
  IconCalendar,
  IconChat,
  IconCheck,
  IconClock,
  IconInstagram,
  IconRefresh,
  IconShield,
  IconWhatsApp,
} from "./icons";
import { Eyebrow, Reveal } from "./ui";

const TODAY = new Date().toISOString().slice(0, 10);

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

const EMPTY: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

const ASSURANCES = [
  {
    icon: IconChat,
    title: "Quick Confirmation",
    desc: "Receive confirmation within 2 hours",
  },
  {
    icon: IconShield,
    title: "No Upfront Payment",
    desc: "Pay only after your consultation",
  },
  {
    icon: IconRefresh,
    title: "Free Rescheduling",
    desc: "Change your appointment anytime, free",
  },
];

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[13px] font-semibold text-ink">
        {label} {required && <span className="text-medical">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-[12px] font-medium text-[#C24141]">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (hasError: boolean) =>
  `w-full rounded-lg border bg-white px-4 py-3.5 text-[14.5px] text-ink placeholder:text-mist/55 transition-all duration-300 focus:border-medical focus:shadow-[0_0_0_3px_rgba(22,119,168,0.12)] ${
    hasError ? "border-[#E08A8A]" : "border-line"
  }`;

export default function Booking({ preselected }: { preselected: string }) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [waUrl, setWaUrl] = useState(CONTACT.whatsappChat);

  useEffect(() => {
    if (preselected) {
      setForm((f) => ({ ...f, service: preselected }));
      setStatus((s) => (s === "sent" ? "idle" : s));
    }
  }, [preselected]);

  const set = (key: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name";
    if (!/^[\d\s()+-]{7,}$/.test(form.phone.trim()))
      next.phone = "Please enter a valid phone number";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address";
    if (!form.service) next.service = "Please select a service";
    if (!form.date) next.date = "Please select a preferred date";
    else if (form.date < TODAY) next.date = "Please select a future date";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const lines = [
      "Hello DentalArtCare! I'd like to request an appointment.",
      "",
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      form.email.trim() ? `• Email: ${form.email.trim()}` : "",
      `• Service: ${form.service}`,
      form.date ? `• Preferred date: ${form.date}` : "",
      form.time ? `• Preferred time: ${form.time}` : "",
      form.message.trim() ? `• Notes: ${form.message.trim()}` : "",
    ]
      .filter((l) => l !== "")
      .join("\n");

    const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(lines)}`;
    setWaUrl(url);
    setStatus("sending");
    window.setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("sent");
    }, 900);
  };

  return (
    <section id="booking" className="relative" aria-label="Book an appointment">
      {/* ── Navy CTA banner ── */}
      <div className="relative overflow-hidden bg-navy py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="glow-drift absolute -left-32 top-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(22,119,168,0.55),transparent_62%)]"
        />
        <div
          aria-hidden="true"
          className="glow-drift absolute -bottom-40 -right-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(85,199,232,0.28),transparent_62%)]"
          style={{ animationDelay: "-5s" }}
        />
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-8 select-none text-center font-display text-[22vw] font-extrabold leading-none text-white/[0.035] lg:text-[16rem]"
        >
          Smile
        </p>

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <Eyebrow tone="dark">Schedule your visit</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              Ready to Love Your Smile?
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mx-auto mt-6 max-w-[52ch] text-[16px] leading-[1.8] text-sky-soft/75">
              Book a consultation with our specialist team and take the first step toward a
              healthier, more confident smile.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#booking-form"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-semibold text-navy transition-all duration-300 hover:bg-sky-soft hover:shadow-[0_16px_40px_-16px_rgba(85,199,232,0.8)]"
              >
                Book Appointment
                <IconArrow className="h-4 w-4 rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
              <a
                href={CONTACT.whatsappChat}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-aqua hover:text-aqua"
              >
                <IconWhatsApp className="h-4 w-4" />
                Contact Us
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ── Booking form ── */}
      <div id="booking-form" className="relative bg-white py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1240px] gap-14 px-6 lg:grid-cols-12">
          {/* Info column */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Booking</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy">
                Book Your Appointment
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 max-w-[46ch] text-[15.5px] leading-[1.8] text-mist">
                Take the first step toward your perfect smile. Our friendly team will confirm
                your booking within 2 hours and prepare everything for a smooth visit.
              </p>
            </Reveal>

            <ul className="mt-9 space-y-5">
              {ASSURANCES.map((a, i) => (
                <Reveal key={a.title} delay={240 + i * 90}>
                  <li className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-frost text-medical">
                      <a.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-[15px] font-bold text-ink">{a.title}</p>
                      <p className="text-[13px] text-mist">{a.desc}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={520}>
              <div className="mt-10 rounded-[20px] border border-line bg-ice p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-mist">
                  Prefer to reach us directly?
                </p>
                <div className="mt-5 space-y-4 text-[14.5px]">
                  <a
                    href={CONTACT.whatsappChat}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3.5 font-semibold text-ink transition-colors hover:text-medical"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-medical shadow-sm transition-transform duration-300 group-hover:scale-110">
                      <IconWhatsApp className="h-5 w-5" />
                    </span>
                    {CONTACT.whatsappDisplay}
                    <span className="ml-auto text-[11px] font-bold uppercase tracking-[0.14em] text-medical">
                      WhatsApp
                    </span>
                  </a>
                  <a
                    href={CONTACT.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3.5 font-semibold text-ink transition-colors hover:text-medical"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-medical shadow-sm transition-transform duration-300 group-hover:scale-110">
                      <IconInstagram className="h-5 w-5" />
                    </span>
                    {CONTACT.instagramHandle}
                  </a>
                  <div className="flex items-center gap-3.5 border-t border-line pt-4 text-mist">
                    <IconClock className="h-5 w-5 shrink-0 text-medical" />
                    <div className="text-[13px] leading-relaxed">
                      {HOURS.map((h) => (
                        <p key={h.days}>
                          <span className="font-semibold text-ink/80">{h.days}:</span> {h.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form column */}
          <Reveal delay={200} className="lg:col-span-7">
            <div className="relative rounded-[22px] border border-line bg-white p-7 shadow-[0_36px_70px_-42px_rgba(8,59,92,0.4)] sm:p-10">
              {status === "sent" ? (
                <div className="flex min-h-[560px] flex-col items-center justify-center text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-soft text-medical">
                    <IconCheck className="h-9 w-9" />
                  </span>
                  <h3 className="mt-7 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-tight tracking-[-0.02em] text-navy">
                    Thank You.
                    <br />
                    Your Appointment Request Has Been Received.
                  </h3>
                  <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-mist">
                    Your DentalArtCare team will contact you shortly — usually within 2 hours.
                  </p>
                  <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full bg-medical px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-medical-deep"
                    >
                      <IconWhatsApp className="h-4 w-4" /> Open WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="inline-flex items-center gap-2 rounded-full border border-ink/12 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-medical hover:text-medical"
                    >
                      Edit Details
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(EMPTY);
                      setStatus("idle");
                    }}
                    className="mt-6 text-[13px] font-semibold text-mist underline-offset-4 transition-colors hover:text-medical hover:underline"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-[20px] font-bold tracking-tight text-navy">
                      Request an Appointment
                    </h3>
                    <span className="hidden items-center gap-2 rounded-full bg-frost px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-medical sm:inline-flex">
                      <IconCalendar className="h-3.5 w-3.5" /> ~2 min
                    </span>
                  </div>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name" htmlFor="bk-name" required error={errors.name}>
                      <input
                        id="bk-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Ayesha Khan"
                        value={form.name}
                        onChange={(e) => set("name")(e.target.value)}
                        className={inputCls(!!errors.name)}
                      />
                    </Field>
                    <Field label="Phone Number" htmlFor="bk-phone" required error={errors.phone}>
                      <input
                        id="bk-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+92 3XX XXXXXXX"
                        value={form.phone}
                        onChange={(e) => set("phone")(e.target.value)}
                        className={inputCls(!!errors.phone)}
                      />
                    </Field>
                    <Field label="Email" htmlFor="bk-email" error={errors.email}>
                      <input
                        id="bk-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => set("email")(e.target.value)}
                        className={inputCls(!!errors.email)}
                      />
                    </Field>
                    <Field label="Preferred Service" htmlFor="bk-service" required error={errors.service}>
                      <select
                        id="bk-service"
                        value={form.service}
                        onChange={(e) => set("service")(e.target.value)}
                        className={`${inputCls(!!errors.service)} ${form.service ? "" : "text-mist/70"}`}
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {BOOKING_SERVICES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Preferred Date" htmlFor="bk-date" required error={errors.date}>
                      <input
                        id="bk-date"
                        type="date"
                        min={TODAY}
                        value={form.date}
                        onChange={(e) => set("date")(e.target.value)}
                        className={inputCls(!!errors.date)}
                      />
                    </Field>
                    <Field label="Preferred Time" htmlFor="bk-time">
                      <select
                        id="bk-time"
                        value={form.time}
                        onChange={(e) => set("time")(e.target.value)}
                        className={`${inputCls(false)} ${form.time ? "" : "text-mist/70"}`}
                      >
                        <option value="">Any time</option>
                        {TIME_SLOTS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <div className="mt-5">
                    <Field label="Additional Message" htmlFor="bk-message">
                      <textarea
                        id="bk-message"
                        rows={4}
                        placeholder="Tell us anything that helps us prepare for your visit…"
                        value={form.message}
                        onChange={(e) => set("message")(e.target.value)}
                        className={`${inputCls(false)} resize-none`}
                      />
                    </Field>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group mt-8 flex w-full items-center justify-center gap-2.5 rounded-full bg-medical px-7 py-4.5 text-[15px] font-semibold text-white transition-all duration-300 hover:bg-medical-deep hover:shadow-[0_18px_40px_-16px_rgba(22,119,168,0.75)] disabled:cursor-wait disabled:opacity-80"
                  >
                    {status === "sending" ? (
                      <>
                        <svg className="h-4.5 w-4.5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
                          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                        </svg>
                        Opening WhatsApp…
                      </>
                    ) : (
                      <>
                        Request Appointment
                        <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-center text-[12.5px] leading-relaxed text-mist">
                    You'll be connected with our team on WhatsApp — no payment is needed to
                    book. Prefer chatting?{" "}
                    <a
                      href={CONTACT.whatsappChat}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-medical underline-offset-4 hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
