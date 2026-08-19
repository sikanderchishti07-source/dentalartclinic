import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Props = {
  before: string;
  after: string;
  alt: string;
  filtered?: boolean;
  className?: string;
};

const BEFORE_FILTER =
  "saturate(0.62) contrast(0.92) brightness(0.87) sepia(0.38) hue-rotate(-14deg)";

export default function BeforeAfter({ before, after, alt, filtered = false, className = "" }: Props) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(97, Math.max(3, pct)));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) setFromClientX(e.clientX);
  };
  const stop = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPos((p) => Math.max(3, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPos((p) => Math.min(97, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPos(3);
    } else if (e.key === "End") {
      e.preventDefault();
      setPos(97);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      className={`relative select-none overflow-hidden ${className}`}
      style={{ touchAction: "pan-y", cursor: "ew-resize" }}
    >
      {/* After (base) */}
      <img
        src={after}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      {/* Before (clipped) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={before}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover"
          style={filtered ? { filter: BEFORE_FILTER } : undefined}
        />
      </div>

      {/* Labels */}
      <span
        className={`absolute left-4 top-4 rounded-full bg-navy/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-opacity duration-300 ${
          pos < 14 ? "opacity-0" : "opacity-100"
        }`}
      >
        Before
      </span>
      <span
        className={`absolute right-4 top-4 rounded-full bg-medical/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-opacity duration-300 ${
          pos > 86 ? "opacity-0" : "opacity-100"
        }`}
      >
        After
      </span>

      {/* Divider + handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-white/95 shadow-[0_0_12px_rgba(8,59,92,0.4)]"
        style={{ left: `${pos}%` }}
      />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
        className="ba-handle absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-navy shadow-[0_10px_24px_-8px_rgba(8,59,92,0.5)] transition-transform duration-200 hover:scale-110"
        style={{ left: `${pos}%` }}
      >
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
        </svg>
      </div>
    </div>
  );
}
