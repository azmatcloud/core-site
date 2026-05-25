"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", labelAr: "خدماتنا", href: "#services" },
  { label: "Who We Serve", labelAr: "عملاؤنا", href: "#who-we-serve" },
  { label: "AMC", labelAr: "عقود الصيانة", href: "#amc" },
  { label: "Contact", labelAr: "تواصل معنا", href: "#contact" },
];

interface NavbarProps {
  lang: "en" | "ar";
  onLangToggle: () => void;
}

export default function Navbar({ lang, onLangToggle }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  const isAr = lang === "ar";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback((href: string) => {
    setMobileOpen(false);
    setActiveHash(href);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 900,
          background: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "1px solid transparent",
          transition: "background 0.4s, backdrop-filter 0.4s, border-color 0.4s",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
          {/* Logo */}
          <a href="#" onClick={() => handleNavClick("#")} style={{ textDecoration: "none", display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{ fontSize: "1.35rem", fontWeight: 800, letterSpacing: "-0.01em", color: "#fff" }}>
              AZMAT<span className="text-gold"> QATAR</span>
            </span>
            <span style={{ fontSize: "0.58rem", letterSpacing: "0.22em", color: "var(--muted)", textTransform: "uppercase", marginTop: 2 }}>
              {isAr ? "إدارة المرافق المتكاملة" : "Integrated Facility Management"}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "2.5rem" }} className="desktop-nav">
            {navLinks.map((link) => (
              <button
                suppressHydrationWarning
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`nav-link ${activeHash === link.href ? "active" : ""}`}
                style={{ background: "none", border: "none", cursor: "pointer" }}
              >
                {isAr ? link.labelAr : link.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            {/* Lang Toggle */}
            <button
              suppressHydrationWarning
              onClick={onLangToggle}
              style={{
                background: "none", border: "1px solid rgba(201,168,76,0.35)",
                color: "var(--gold)", padding: "0.4rem 0.875rem",
                fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em",
                cursor: "pointer", transition: "background 0.3s",
                fontFamily: "inherit",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
              aria-label="Toggle language"
              className="desktop-only-btn"
            >
              {isAr ? "EN" : "عربي"}
            </button>

            {/* CTA */}
            <button
              suppressHydrationWarning
              onClick={() => handleNavClick("#contact")}
              className="btn-primary desktop-only-btn"
              style={{ padding: "0.6rem 1.25rem", fontSize: "0.75rem" }}
            >
              {isAr ? "اتصل بنا" : "Get a Quote"}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="mobile-menu-btn"
              style={{ background: "none", border: "none", cursor: "pointer", display: "none", padding: "0.25rem" }}
              aria-label="Toggle menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 5H24" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round"/>
                <path d="M0 12H24" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round"/>
                <path d="M0 19H24" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => { if (e.target === e.currentTarget) setMobileOpen(false); }}
            style={{
              position: "fixed", inset: 0, zIndex: 1999,
              background: "#000000",
              display: "flex", flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2.5rem",
              padding: "2rem",
            }}
          >
            {/* Close Button X Icon */}
            <button
              onClick={() => setMobileOpen(false)}
              style={{
                position: "absolute", top: "2rem", right: isAr ? "auto" : "2rem", left: isAr ? "2rem" : "auto",
                background: "none", border: "none", cursor: "pointer", padding: "0.5rem"
              }}
              aria-label="Close menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Links */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem" }}>
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    background: "none", border: "none", color: "#ffffff",
                    fontSize: "24px", fontWeight: 700,
                    cursor: "pointer", fontFamily: "inherit",
                    transition: "color 0.3s ease, transform 0.3s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.transform = "scale(1.05)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "#ffffff"; e.currentTarget.style.transform = "scale(1)"; }}
                >
                  {isAr ? link.labelAr : link.label}
                </motion.button>
              ))}
            </div>

            {/* Language & CTA in overlay */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.05 }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.25rem", marginTop: "1rem" }}
            >
              <button
                onClick={() => { onLangToggle(); setMobileOpen(false); }}
                className="btn-ghost"
                style={{ fontSize: "16px", padding: "0.75rem 2.25rem", borderColor: "rgba(201,168,76,0.4)", color: "var(--gold)" }}
              >
                {isAr ? "English" : "عربي"}
              </button>
              <button
                onClick={() => handleNavClick("#contact")}
                className="btn-primary"
                style={{ fontSize: "16px", padding: "0.75rem 2.5rem" }}
              >
                {isAr ? "اتصل بنا" : "Get a Quote"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .desktop-only-btn { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
