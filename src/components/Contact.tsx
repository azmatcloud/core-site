import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowRight, Send } from "lucide-react";
import { useForm } from "react-hook-form";

type FormData = { name: string; company: string; email: string; phone: string; service: string; message: string };

interface ContactProps {
  lang: "en" | "ar";
}

const services = [
  { en: "MEP Services & HVAC", ar: "خدمات الميكانيكا والكهرباء والتكييف" },
  { en: "Annual Maintenance Contract (AMC)", ar: "عقود الصيانة السنوية" },
  { en: "Electrical & Plumbing", ar: "الكهرباء والسباكة" },
  { en: "Steel Fabrication", ar: "تصنيع الحديد والمعادن" },
  { en: "Carpentry & Fit-Out", ar: "النجارة والتشطيبات" },
  { en: "Building Maintenance", ar: "صيانة المباني" },
  { en: "Trading & Supplies", ar: "التجارة والتوريدات" },
];

export default function Contact({ lang }: ContactProps) {
  const isAr = lang === "ar";
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { register, handleSubmit, reset } = useForm<FormData>();
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  const onSubmit = (data: FormData) => {
    setSubmittedData(data);
  };

  return (
    <section id="contact" style={{ background: "var(--charcoal)", padding: "7rem 0", position: "relative" }}>
      <div className="geo-grid" />
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span className="section-label" style={{ justifyContent: "center" }}>
            {isAr ? "تواصل معنا" : "Get In Touch"}
          </span>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: "1rem" }}>
            {isAr ? "ابدأ مشروعك اليوم" : "Start Your Project Today"}
            <br />
            <span className="text-gold-grad">{isAr ? "نحن هنا للمساعدة" : "We're Ready to Help"}</span>
          </h2>
          <span className="gold-divider gold-divider-center" />
        </motion.div>

        {/* Split Layout */}
        <div className="contact-grid">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: isAr ? 30 : -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            style={{ textAlign: isAr ? "right" : "left" }}
          >
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#fff", marginBottom: "2rem" }}>
              {isAr ? "معلومات التواصل" : "Contact Information"}
            </h3>

            {[
              { icon: Phone, label: isAr ? "هاتف" : "Phone", value: "00974 51753533", href: "tel:0097451753533" },
              { icon: Phone, label: "WhatsApp", value: "00974 51753533", href: "https://wa.me/97451753533" },
              { icon: Mail, label: isAr ? "البريد الإلكتروني" : "Email", value: "info@azmatqatar.com", href: "mailto:info@azmatqatar.com" },
              { icon: MapPin, label: isAr ? "العنوان" : "Address", value: isAr ? "صندوق بريد ٤٠٦٣٩، الدوحة، قطر" : "Post Box 40639, Doha, Qatar", href: undefined },
              { icon: Clock, label: isAr ? "ساعات العمل" : "Working Hours", value: isAr ? "الأحد – الخميس: ٨:٠٠ ص – ٦:٠٠ م" : "Sunday – Thursday: 8:00 AM – 6:00 PM", href: undefined },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", alignItems: "flex-start", flexDirection: isAr ? "row-reverse" : "row" }}>
                  <div style={{
                    width: 40, height: 40, flexShrink: 0,
                    background: "var(--gold-dim)", border: "1px solid var(--gold-border)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon size={16} color="var(--gold)" strokeWidth={1.5} />
                  </div>
                  <div style={{ textAlign: isAr ? "right" : "left" }}>
                    <div style={{ fontSize: "0.7rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.2rem" }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
                      >{item.value}</a>
                    ) : (
                      <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9rem" }}>{item.value}</span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Address Block replacing Google Maps */}
            <div className="address-block">
              <MapPin size={18} color="#C9A84C" style={{ flexShrink: 0, marginTop: "2px" }} />
              <div>
                <p className="company">AZMAT QATAR</p>
                <p className="location" style={{ lineHeight: 1.4 }}>
                  {isAr ? (
                    <>
                      صندوق بريد ٤٠٦٣٩
                      <br />
                      الدوحة، قطر
                    </>
                  ) : (
                    <>
                      Post Box 40639
                      <br />
                      Doha, Qatar
                    </>
                  )}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: isAr ? -30 : 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            style={{
              background: "var(--charcoal-2)",
              border: "1px solid rgba(255,255,255,0.07)",
              padding: "2.5rem",
              direction: isAr ? "rtl" : "ltr",
            }}
          >
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#fff", marginBottom: "0.5rem" }}>
              {isAr ? "أرسل رسالة" : "Send Us a Message"}
            </h3>
            <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "2rem" }}>
              {isAr ? "سنرد عليك خلال يوم عمل واحد." : "We respond within one business day."}
            </p>

            {submittedData ? (
              <div style={{ textAlign: "center", padding: "1.5rem 0" }}>
                <div className="text-gold-grad" style={{ fontSize: "2rem", marginBottom: "0.5rem", fontWeight: 800 }}>✓</div>
                <h4 style={{ color: "#fff", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.5rem" }}>
                  {isAr ? "تم تجهيز رسالتك بنجاح!" : "Message Prepared Successfully!"}
                </h4>
                <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "2rem", lineHeight: 1.5 }}>
                  {isAr
                    ? "لضمان الاستجابة السريعة، يرجى النقر أدناه لإرسال استفسارك مباشرةً عبر واتساب:"
                    : "To ensure an instant response, please click below to send your inquiry directly via WhatsApp:"}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {/* Send via WhatsApp */}
                  <a
                    href={`https://wa.me/97451753533?text=${encodeURIComponent(
                      `${isAr ? "*طلب استفسار جديد من الموقع*" : "*New Website Inquiry*"}\n────────────────────\n${isAr ? "*الاسم:*" : "*Name:*"} ${submittedData.name}\n${submittedData.company ? `${isAr ? "*الشركة:*" : "*Company:*"} ${submittedData.company}\n` : ""}${isAr ? "*البريد الإلكتروني:*" : "*Email:*"} ${submittedData.email}\n${submittedData.phone ? `${isAr ? "*الهاتف:*" : "*Phone:*"} ${submittedData.phone}\n` : ""}${submittedData.service ? `${isAr ? "*الخدمة المطلوبة:*" : "*Service:*"} ${submittedData.service}\n` : ""}\n${isAr ? "*الرسالة:*" : "*Message:*"} ${submittedData.message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.75rem",
                      background: "#25D366",
                      color: "#fff",
                      border: "none",
                      padding: "0.85rem 1.5rem",
                      fontWeight: 600,
                      textDecoration: "none",
                      transition: "transform 0.2s, box-shadow 0.2s",
                      boxShadow: "0 4px 12px rgba(37,211,102,0.2)"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 6px 20px rgba(37,211,102,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.boxShadow = "0 4px 12px rgba(37,211,102,0.2)";
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </svg>
                    {isAr ? "إرسال عبر واتساب" : "Send via WhatsApp"}
                  </a>

                  {/* Reset/Submit Another */}
                  <button
                    onClick={() => {
                      setSubmittedData(null);
                      reset();
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--muted)",
                      fontSize: "0.85rem",
                      textDecoration: "underline",
                      cursor: "pointer",
                      marginTop: "1.25rem",
                      transition: "color 0.2s"
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
                  >
                    {isAr ? "إرسال رسالة أخرى" : "Send Another Inquiry"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <input suppressHydrationWarning {...register("name", { required: true })} placeholder={isAr ? "الاسم الكامل *" : "Full Name *"} className="form-input" />
                  <input suppressHydrationWarning {...register("company")} placeholder={isAr ? "اسم الشركة" : "Company Name"} className="form-input" />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <input suppressHydrationWarning {...register("email", { required: true })} type="email" placeholder={isAr ? "البريد الإلكتروني *" : "Email Address *"} className="form-input" />
                  <input suppressHydrationWarning {...register("phone")} placeholder={isAr ? "رقم الهاتف" : "Phone Number"} className="form-input" />
                </div>
                <select suppressHydrationWarning {...register("service")} className="form-input" style={{ cursor: "pointer" }}>
                  <option value="">{isAr ? "اختر الخدمة المطلوبة" : "Select Service Required"}</option>
                  {services.map((s, i) => (
                    <option key={i} value={s.en}>{isAr ? s.ar : s.en}</option>
                  ))}
                </select>
                <textarea suppressHydrationWarning {...register("message", { required: true })} placeholder={isAr ? "تفاصيل مشروعك أو استفسارك..." : "Tell us about your project or inquiry..."} className="form-input" rows={5} style={{ resize: "vertical" }} />
                <button suppressHydrationWarning type="submit" className="btn-primary contact-submit-btn">
                  {isAr ? "إرسال الرسالة" : "Send Message"}
                  <ArrowRight size={15} style={{ transform: isAr ? "rotate(180deg)" : "none" }} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 4rem;
          align-items: start;
        }
        .contact-submit-btn {
          width: auto;
          justify-content: center;
          margin-top: 0.25rem;
        }
        .address-block { display: flex; align-items: flex-start; gap: 10px; margin-top: 24px; }
        .address-block .company { font-size: 15px; font-weight: 600; color: #C9A84C; }
        .address-block .location { font-size: 13px; color: rgba(255,255,255,0.65); margin-top: 2px; }
        
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          #contact form > div {
            grid-template-columns: 1fr !important;
          }
          .contact-submit-btn {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}
