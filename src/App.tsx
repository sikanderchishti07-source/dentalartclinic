import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import TreatmentFinder from "./components/TreatmentFinder";
import About from "./components/About";
import Services from "./components/Services";
import SmileDesign from "./components/SmileDesign";
import Doctors from "./components/Doctors";
import Technology from "./components/Technology";
import SmileAnalysis from "./components/SmileAnalysis";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Experience from "./components/Experience";
import Journey from "./components/Journey";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import { IconArrow } from "./components/icons";

export default function App() {
  const [preselected, setPreselected] = useState("");
  const [showMobileCta, setShowMobileCta] = useState(false);
  const [bookingVisible, setBookingVisible] = useState(false);

  const book = useCallback((service?: string) => {
    if (service) setPreselected(service);
    document.getElementById("booking")?.scrollIntoView();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowMobileCta(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const bookingEl = document.getElementById("booking");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setBookingVisible(e.isIntersecting)),
      { threshold: 0.06 }
    );
    if (bookingEl) io.observe(bookingEl);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <div className="relative">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-medical focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <TrustStrip />
        <TreatmentFinder onBook={book} />
        <About />
        <Services onBook={book} />
        <SmileDesign onBook={book} />
        <Doctors onBook={book} />
        <Technology />
        <SmileAnalysis onBook={book} />
        <Gallery onBook={book} />
        <Testimonials />
        <Experience />
        <Journey />
        <Booking preselected={preselected} />
      </main>

      <Footer />

      {/* Sticky mobile booking CTA */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 transition-all duration-500 md:hidden ${
          showMobileCta && !bookingVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
        aria-hidden={!showMobileCta || bookingVisible}
      >
        <div className="bg-gradient-to-t from-white via-white/95 to-transparent px-4 pb-[calc(0.9rem+env(safe-area-inset-bottom))] pt-6">
          <a
            href="#booking"
            tabIndex={showMobileCta && !bookingVisible ? 0 : -1}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-medical py-4 text-[15px] font-semibold text-white shadow-[0_18px_40px_-14px_rgba(22,119,168,0.75)] transition-colors active:bg-medical-deep"
          >
            Book Appointment
            <IconArrow className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Film grain */}
      <div className="noise-overlay" aria-hidden="true" />
    </div>
  );
}
