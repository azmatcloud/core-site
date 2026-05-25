"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface TrustBarProps {
  lang: "en" | "ar";
}


// ── Marquee track — scrolling trust signals ───────────────────────────────
const MARQUEE_ITEMS = [
  { dot: true,  label: "AMC Specialists",              labelAr: "متخصصو عقود الصيانة" },
  { dot: true,  label: "MEP Certified",                labelAr: "معتمدون في الميكانيكا والكهرباء" },
  { dot: true,  label: "Doha-Based Team",              labelAr: "فريق مقره الدوحة" },
  { dot: true,  label: "HVAC Experts",                 labelAr: "خبراء أنظمة التكييف" },
  { dot: true,  label: "Qatar Vision 2030 Aligned",    labelAr: "متوافق مع رؤية قطر ٢٠٣٠" },
  { dot: true,  label: "Civil Defence Compliant",      labelAr: "متوافق مع الدفاع المدني" },
  { dot: true,  label: "Licensed & Insured",           labelAr: "مرخّص ومؤمَّن" },
  { dot: true,  label: "Steel Fabrication Specialists",labelAr: "متخصصو تصنيع المعادن" },
];

export default function TrustBar({ lang }: TrustBarProps) {
  const isAr = lang === "ar";
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
      style={{ background: "var(--charcoal)", position: "relative" }}
    >

      {/* ── MARQUEE — scrolling trust signals ─────────────────────────────
          Completely separate from the stats strip above.
          Uses CSS animation `marquee` on a max-content track duplicated once.
      ─────────────────────────────────────────────────────────────────── */}
      <div className="marquee-wrap" aria-hidden="true">
        {/* Gradient fade masks */}
        <div className="marquee-fade marquee-fade--left" />
        <div className="marquee-fade marquee-fade--right" />

        {/* Scrolling track — duplicated once for seamless loop */}
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot" />
              {isAr ? item.labelAr : item.label}
            </span>
          ))}
        </div>
      </div>

      {/* ── Scoped styles ──────────────────────────────────────────────── */}
      <style>{`
        /* Marquee wrapper — separate block below stats strip */
        .marquee-wrap {
          position: relative;
          overflow: hidden;
          width: 100%;
          border-top: 0.5px solid rgba(201,168,76,0.15);
          padding: 12px 0;
        }

        /* Gradient fade masks */
        .marquee-fade {
          position: absolute;
          top: 0; bottom: 0;
          width: 100px;
          pointer-events: none;
          z-index: 2;
        }
        .marquee-fade--left  { left: 0;  background: linear-gradient(to right, var(--charcoal), transparent); }
        .marquee-fade--right { right: 0; background: linear-gradient(to left,  var(--charcoal), transparent); }

        /* Scrolling track — max-content width, animated */
        .marquee-track {
          display: flex;
          width: max-content;
          gap: 3rem;
          animation: marqueeScroll 22s linear infinite;
        }
        .marquee-wrap:hover .marquee-track {
          animation-play-state: paused;
        }

        /* Single marquee item */
        .marquee-item {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          font-size: clamp(11px, 2.5vw, 13px);
          font-weight: 500;
          color: rgba(255,255,255,0.65);
          letter-spacing: 0.06em;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .marquee-dot {
          width: 5px;
          height: 5px;
          background: #C9A84C;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* Marquee keyframe — translateX(-50%) scrolls exactly one copy width */
        @keyframes marqueeScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </motion.section>
  );
}
