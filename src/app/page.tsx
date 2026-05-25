"use client";
import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import WhoWeServe from "@/components/WhoWeServe";
import WhyUs from "@/components/WhyUs";
import AMC from "@/components/AMC";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [lang, setLang] = useState<"en" | "ar">("en");

  const [showContact, setShowContact] = useState(false);

  const toggleLang = useCallback(() => {
    setLang((l) => (l === "en" ? "ar" : "en"));
  }, []);

  // Apply RTL direction
  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.body.style.fontFamily = lang === "ar" ? "var(--font-ar)" : "var(--font-en)";
  }, [lang]);

  // Custom cursor
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    let rafId: number;
    let ringX = 0, ringY = 0;
    let dotX = 0, dotY = 0;

    const onMove = (e: MouseEvent) => {
      dotX = e.clientX; dotY = e.clientY;
    };

    const animate = () => {
      // Smooth ring lag
      ringX += (dotX - ringX) * 0.18;
      ringY += (dotY - ringY) * 0.18;
      dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(animate);
    };

    const onHoverIn = () => ring.classList.add("cursor-hover");
    const onHoverOut = () => ring.classList.remove("cursor-hover");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.querySelectorAll("a, button, [role='button']").forEach((el) => {
      el.addEventListener("mouseenter", onHoverIn);
      el.addEventListener("mouseleave", onHoverOut);
    });
    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Custom cursor elements */}
      <div id="cursor-dot" aria-hidden="true" />
      <div id="cursor-ring" aria-hidden="true" />

      {/* Navbar */}
      <Navbar lang={lang} onLangToggle={toggleLang} />

      {/* Main content */}
      <main>
        <Hero lang={lang} onContactClick={scrollToContact} />
        <TrustBar lang={lang} />
        <Services lang={lang} />
        <WhoWeServe lang={lang} />
        <WhyUs lang={lang} />
        <AMC lang={lang} />
        <Contact lang={lang} />
      </main>

      <Footer lang={lang} onLangToggle={toggleLang} />

      {/* WhatsApp Floating Button with pulsing ring */}
      <a
        href="https://wa.me/97451753533"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        id="whatsapp-float"
      >
        {/* Official WhatsApp SVG logo */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28" height="28"
          viewBox="0 0 24 24"
          fill="#ffffff"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
      </a>

      <style>{`
        #whatsapp-float {
          position: fixed;
          bottom: 28px;
          right: 28px;
          width: 56px;
          height: 56px;
          background: #25D366;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(37,211,102,0.4);
          z-index: 9999;
          text-decoration: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        #whatsapp-float::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid rgba(37,211,102,0.4);
          animation: waPulse 2.5s ease-out infinite;
          pointer-events: none;
        }
        #whatsapp-float:hover {
          transform: scale(1.1);
          box-shadow: 0 8px 32px rgba(37,211,102,0.6);
        }
        @keyframes waPulse {
          0%   { transform: scale(1);   opacity: 0.8; }
          70%  { transform: scale(1.6); opacity: 0; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        [dir='rtl'] #whatsapp-float { right: auto; left: 28px; }

        @media (max-width: 768px) {
          #whatsapp-float {
            bottom: 20px !important;
            right: 16px !important;
            width: 50px !important;
            height: 50px !important;
          }
          [dir='rtl'] #whatsapp-float {
            right: auto !important;
            left: 16px !important;
          }
        }
      `}</style>
    </>
  );
}
