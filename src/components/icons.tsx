type IconProps = { className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function LogoMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="#1677A8" />
      <path
        d="M20 9.6c-2.6-1.5-6.3-2-8.7.2-2.5 2.3-2.6 6-1.4 8.9 1.2 2.9 1.8 6 2.3 9.2.3 1.9.7 5.3 2.8 5.3 2.4 0 2.1-4.1 2.8-6.8.4-1.7 1-3 2.2-3s1.8 1.3 2.2 3c.7 2.7.4 6.8 2.8 6.8 2.1 0 2.5-3.4 2.8-5.3.5-3.2 1.1-6.3 2.3-9.2 1.2-2.9 1.1-6.6-1.4-8.9-2.4-2.2-6.1-1.7-8.7-.2Z"
        fill="none"
        stroke="#DDF3FA"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="15.5" r="1.6" fill="#55C7E8" />
    </svg>
  );
}

export function IconTooth({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 3.2c-1.9-1.1-4.6-1.5-6.4.1-1.9 1.7-2 4.6-1.1 6.8.9 2.2 1.4 4.5 1.8 6.9.2 1.4.5 3.9 2 3.9 1.8 0 1.6-3 2.1-5 .3-1.3.7-2.3 1.6-2.3s1.3 1 1.6 2.3c.5 2 .3 5 2.1 5 1.5 0 1.8-2.5 2-3.9.4-2.4.9-4.7 1.8-6.9.9-2.2.8-5.1-1.1-6.8-1.8-1.6-4.5-1.2-6.4-.1Z" />
    </svg>
  );
}

export function IconWhitening({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M10.5 5.6C9 4.7 7 4.5 5.7 5.7 4.3 7 4.2 9.2 4.9 10.8c.7 1.7 1 3.4 1.3 5.2.2 1 .4 2.9 1.5 2.9 1.3 0 1.2-2.2 1.6-3.7.2-1 .5-1.7 1.2-1.7s1 .7 1.2 1.7c.4 1.5.3 3.7 1.6 3.7 1.1 0 1.3-1.9 1.5-2.9.2-1.4.5-3 1-4.4" />
      <path d="M18.5 2.5v4M16.5 4.5h4M20.5 9.5v2.4M19.3 10.7h2.4M15 14l.9.9" />
    </svg>
  );
}

export function IconImplant({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M8.5 3.5h7l-1 4.5h-5l-1-4.5Z" />
      <path d="M9.5 8h5l-.6 2.5h-3.8L9.5 8ZM10.1 10.5h3.8l-.5 2.5h-2.8l-.5-2.5ZM10.6 13h2.8l-.5 2.5h-1.8l-.5-2.5ZM11.1 15.5h1.8l-.4 2.2c-.2.8-.8.8-1 0l-.4-2.2Z" />
      <path d="M9.2 9.2h5.6M9.8 11.7h4.4M10.4 14.2h3.2" />
    </svg>
  );
}

export function IconBraces({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 4.2c-1.6-.9-4-1.3-5.5.1-1.6 1.5-1.7 4-.9 5.9.5 1.2.9 2.5 1.2 3.9" />
      <path d="M12 4.2c1.6-.9 4-1.3 5.5.1 1.6 1.5 1.7 4 .9 5.9-.5 1.2-.9 2.5-1.2 3.9" />
      <path d="M6.7 14.1c.2 1.6.4 3.9 1.6 3.9 1.4 0 1.3-2.3 1.7-3.8.3-1 .6-1.7 1.3-1.7h1.4c.7 0 1 .7 1.3 1.7.4 1.5.3 3.8 1.7 3.8 1.2 0 1.4-2.3 1.6-3.9" />
      <rect x="9.9" y="9.4" width="4.2" height="3.4" rx="0.8" />
      <path d="M3.5 11.1h6.4M14.1 11.1h6.4" />
    </svg>
  );
}

export function IconRootCanal({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 3.2c-1.9-1.1-4.6-1.5-6.4.1-1.9 1.7-2 4.6-1.1 6.8.9 2.2 1.4 4.5 1.8 6.9.2 1.4.5 3.9 2 3.9 1.8 0 1.6-3 2.1-5 .3-1.3.7-2.3 1.6-2.3s1.3 1 1.6 2.3c.5 2 .3 5 2.1 5 1.5 0 1.8-2.5 2-3.9.4-2.4.9-4.7 1.8-6.9.9-2.2.8-5.1-1.1-6.8-1.8-1.6-4.5-1.2-6.4-.1Z" />
      <path d="M12 6v4.5M12 10.5c-.4 2-.8 3.4-1.4 5M12 10.5c.4 2 .8 3.4 1.4 5" />
      <circle cx="12" cy="6" r="0.4" fill="currentColor" />
    </svg>
  );
}

export function IconCleaning({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M10.8 5.4C9.2 4.5 6.9 4.2 5.4 5.5 3.8 7 3.7 9.4 4.5 11.2c.7 1.8 1.1 3.7 1.4 5.6.2 1.1.4 3.1 1.6 3.1 1.4 0 1.3-2.4 1.7-4 .2-1 .6-1.8 1.3-1.8.7 0 1.1.8 1.3 1.8.4 1.6.3 4 1.7 4 1.2 0 1.4-2 1.6-3.1.3-1.9.7-3.8 1.4-5.6.3-.7.5-1.5.5-2.3" />
      <path d="M18.8 3.2l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
      <path d="M15.5 9.2l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4.4-1Z" />
    </svg>
  );
}

export function IconVeneer({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M13.5 4.6c-1.6-.9-3.9-1.2-5.4.1-1.6 1.4-1.7 3.9-.9 5.7.7 1.8 1.1 3.7 1.4 5.6.2 1.1.4 3 1.6 3 1.4 0 1.3-2.4 1.6-3.9.3-1 .6-1.8 1.3-1.8" />
      <path d="M15.6 3.9c1.7.1 3.2.8 4.1 2.2 1.2 1.8 1 4.3.1 6.3-.8 1.9-1.2 3.9-1.5 5.9-.2 1.1-.5 3-1.7 2.9-1.4 0-1.2-2.4-1.6-4-.2-1-.6-1.7-1.3-1.7s-1.1.7-1.3 1.7c-.4 1.6-.2 4-1.6 4" />
      <path d="M9.2 8.4c.9-.6 2.1-.6 3 0M8.6 11.2c1.3-.8 3-.8 4.3 0" />
    </svg>
  );
}

export function IconStar({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2.9l2.7 5.5 6.1.9-4.4 4.3 1 6L12 16.8l-5.4 2.8 1-6-4.4-4.3 6.1-.9L12 2.9z"
      />
    </svg>
  );
}

export function IconArrow({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke} strokeWidth={1.8}>
      <path d="M4 12h15M13.5 5.5L20 12l-6.5 6.5" />
    </svg>
  );
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke} strokeWidth={1.8}>
      <path d="M4.5 12.5l5 5L19.5 6.5" />
    </svg>
  );
}

export function IconPhone({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M5.5 4h3l1.5 4-2 1.5c.9 2.2 2.8 4.1 5 5l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10 19 5 14 5 7.5c0-1.9.2-3.5.5-3.5Z" />
    </svg>
  );
}

export function IconWhatsApp({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z" />
      <path d="M9 8.8c-.3.8-.3 1.9.3 3.1.7 1.4 1.8 2.5 3.1 3.1 1.2.6 2.3.6 3.1.3l.4-1.6-2-1-.9.9c-.8-.4-1.6-1.2-2-2l.9-.9-1-2L9 8.8Z" />
    </svg>
  );
}

export function IconInstagram({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconFacebook({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M13.4 21v-6.9h2.3l.4-2.9h-2.7V9.3c0-.8.3-1.4 1.5-1.4h1.3V5.3c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v2.7H8.5v2.9h2.6V21h2.3Z"
      />
    </svg>
  );
}

export function IconClock({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function IconCalendar({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4M8 13.5h2.5M13.5 13.5H16M8 17h2.5" />
    </svg>
  );
}

export function IconShield({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 3.5l7 2.5v5.2c0 4.5-3 7.7-7 9.3-4-1.6-7-4.8-7-9.3V6l7-2.5Z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </svg>
  );
}

export function IconRefresh({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M4.5 12a7.5 7.5 0 0 1 13-5.1L20 9.5M20 4.5v5h-5M19.5 12a7.5 7.5 0 0 1-13 5.1L4 14.5M4 19.5v-5h5" />
    </svg>
  );
}

export function IconChat({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H12l-4.5 4v-4h-1A2.5 2.5 0 0 1 4 13.5v-7Z" />
      <path d="M8.5 9h7M8.5 12h4.5" />
    </svg>
  );
}

export function IconScan({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M3.5 8V6a2.5 2.5 0 0 1 2.5-2.5h2M16 3.5h2A2.5 2.5 0 0 1 20.5 6v2M20.5 16v2a2.5 2.5 0 0 1-2.5 2.5h-2M8 20.5H6A2.5 2.5 0 0 1 3.5 18v-2" />
      <path d="M12 7.6c-1.2-.7-2.9-.9-4 .1-1.2 1-1.2 2.8-.6 4.2.6 1.3.8 2.8 1.1 4.3.1.9.3 2.4 1.3 2.4 1.1 0 1-1.9 1.3-3.1.2-.8.5-1.4 1-1.4s.8.6 1 1.4c.3 1.2.2 3.1 1.3 3.1 1 0 1.2-1.5 1.3-2.4.3-1.5.5-3 1.1-4.3.6-1.4.6-3.2-.6-4.2-1.1-1-2.8-.8-4-.1Z" />
      <path d="M6.5 12h11" strokeDasharray="2 2.4" />
    </svg>
  );
}

export function IconPlan({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M5 4.5h14A1.5 1.5 0 0 1 20.5 6v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18V6A1.5 1.5 0 0 1 5 4.5Z" />
      <path d="M7.5 9h5M7.5 12.5h9M7.5 16h6.5" />
      <circle cx="16.8" cy="9" r="1.4" />
    </svg>
  );
}

export function IconImaging({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 3.5l7 3.5-7 3.5-7-3.5 7-3.5Z" />
      <path d="M5 10.5l7 3.5 7-3.5M5 14l7 3.5 7-3.5" />
    </svg>
  );
}

export function IconPrecision({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.5V6M12 18v3.5M2.5 12H6M18 12h3.5" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconQuote({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.2 16.5c-1.6-.9-2.7-2.6-2.7-4.8C3.5 8 6 5.6 9.3 5v2.3c-1.7.5-2.8 1.8-2.9 3.4.3-.1.6-.2 1-.2 1.6 0 2.8 1.2 2.8 2.9s-1.3 3-3 3c-.4 0-.7 0-1-.1Zm9.6 0c-1.6-.9-2.7-2.6-2.7-4.8 0-3.7 2.5-6.1 5.8-6.7v2.3c-1.7.5-2.8 1.8-2.9 3.4.3-.1.6-.2 1-.2 1.6 0 2.8 1.2 2.8 2.9s-1.3 3-3 3c-.4 0-.7 0-1-.1Z"
      />
    </svg>
  );
}

export function IconMenu({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke} strokeWidth={1.8}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  );
}

export function IconClose({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke} strokeWidth={1.8}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function IconToothPain({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 4.4c-1.7-1-4.2-1.4-5.8.1-1.7 1.5-1.8 4.1-1 6.1.8 2 1.2 4 1.6 6.1.2 1.2.4 3.4 1.8 3.4 1.6 0 1.4-2.6 1.9-4.4.3-1.1.6-2 1.4-2" />
      <path d="M12 4.4c1.7-1 4.2-1.4 5.8.1 1.7 1.5 1.8 4.1 1 6.1-.5 1.2-.8 2.4-1.1 3.6" />
      <path d="M14.5 13.5l-2.2 3h2.6l-2.2 3" />
    </svg>
  );
}

export function IconSparkleTooth({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M10.3 5.8C8.8 4.9 6.6 4.6 5.2 5.8 3.7 7.1 3.6 9.3 4.4 11c.7 1.7 1.1 3.4 1.4 5.2.2 1 .4 2.9 1.5 2.9 1.3 0 1.2-2.2 1.6-3.7.2-1 .6-1.7 1.3-1.7s1.1.7 1.3 1.7c.4 1.5.3 3.7 1.6 3.7 1.1 0 1.3-1.9 1.5-2.9.3-1.8.7-3.5 1.4-5.2.2-.4.3-.9.4-1.3" />
      <path d="M18 2.5v4.4M15.8 4.7h4.4M20.6 9.8v2.8M19.2 11.2H22" />
    </svg>
  );
}

export function IconBrush({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M14.5 3.5l6 6-3.2 3.2a2.3 2.3 0 0 1-3.3 0l-2.7-2.7a2.3 2.3 0 0 1 0-3.3L14.5 3.5Z" />
      <path d="M11.3 9.5L4.6 16.2a2.4 2.4 0 0 0 0 3.4l-.2-.2a2.4 2.4 0 0 0 3.4 0l6.7-6.7" />
      <path d="M16 6l2 2M13.8 8.2l2 2" />
    </svg>
  );
}

export function IconFamily({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M9.2 5.6C8 4.9 6.4 4.7 5.3 5.7 4.1 6.8 4 8.6 4.6 10c.5 1.3.8 2.7 1 4.1.2.8.3 2.3 1.2 2.3 1 0 .9-1.7 1.2-2.9.2-.8.5-1.4 1-1.4s.8.6 1 1.4c.3 1.2.2 2.9 1.2 2.9.9 0 1-1.5 1.2-2.3.2-1.4.5-2.8 1-4.1.6-1.4.5-3.2-.7-4.3-1-1-2.6-.8-3.5-.1Z" />
      <path d="M16.9 8.1c-.9-.5-2-.6-2.8.1-.9.8-.9 2-.5 3 .3.9.5 1.9.7 2.9.1.6.2 1.6.8 1.6.7 0 .6-1.2.8-2 .2-.6.4-1 .8-1s.6.4.8 1c.2.8.1 2 .8 2 .6 0 .7-1 .8-1.6.2-1 .4-2 .7-2.9.4-1 .4-2.2-.5-3-.8-.7-1.9-.6-2.6-.1Z" />
      <path d="M4 20.5c1.5-1.2 3.4-1.2 4.9 0M14.5 20.5c1.2-1 2.7-1 3.9 0" />
    </svg>
  );
}

export function IconUpload({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 15V4M7.5 8.5L12 4l4.5 4.5" />
      <path d="M4.5 15v3A2.5 2.5 0 0 0 7 20.5h10a2.5 2.5 0 0 0 2.5-2.5v-3" />
    </svg>
  );
}

export function IconRoute({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <circle cx="6" cy="5.5" r="2.2" />
      <circle cx="18" cy="18.5" r="2.2" />
      <path d="M8.2 5.5H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.8" strokeDasharray="3 3" />
    </svg>
  );
}

export const SERVICE_ICONS = {
  whitening: IconWhitening,
  implant: IconImplant,
  braces: IconBraces,
  rootcanal: IconRootCanal,
  cleaning: IconCleaning,
  veneer: IconVeneer,
};

export const FINDER_ICONS = {
  pain: IconToothPain,
  sparkle: IconSparkleTooth,
  implant: IconImplant,
  whitening: IconWhitening,
  cleaning: IconBrush,
  family: IconFamily,
  braces: IconBraces,
};
