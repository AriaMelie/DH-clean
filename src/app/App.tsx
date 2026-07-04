import { useState, useEffect, useCallback, type FormEvent } from "react";
import { Menu, X, ArrowRight, Check, ChevronDown, Phone, Mail, MapPin, Star } from "lucide-react";
import { Link } from "react-router";
import { useContent } from "../data/useContent";
import { createBooking } from "../lib/bookings";
import { ADMIN_PHONE } from "../lib/firebase";
import emailjs from "@emailjs/browser";

const serif = "'Noto Serif KR', serif";
const sans = "'Noto Sans KR', sans-serif";

const EMAILJS_SERVICE_ID = "service_suf5zgk";
const EMAILJS_TEMPLATE_ID = "template_xrlv03p";
const EMAILJS_PUBLIC_KEY = "fYY55WABwyLcsl7Yn";

emailjs.init(EMAILJS_PUBLIC_KEY);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formService, setFormService] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formTime, setFormTime] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleMenuKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape" && menuOpen) setMenuOpen(false);
  }, [menuOpen]);

  useEffect(() => {
    window.addEventListener("keydown", handleMenuKeyDown);
    return () => window.removeEventListener("keydown", handleMenuKeyDown);
  }, [handleMenuKeyDown]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPhone.trim() || !formService) return;

    setFormLoading(true);

    try {
      try {
        await createBooking({
          name: formName,
          phone: formPhone,
          service: formService,
          date: formDate,
          time: formTime,
          message: formMessage,
        });
        console.log("Booking saved to Firebase");
      } catch (firebaseErr) {
        console.log("Firebase skipped:", firebaseErr);
      }

      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formName,
            from_phone: formPhone,
            service: formService,
            date: formDate || "미정",
            time: formTime || "미정",
            message: formMessage || "없음",
            to_email: "lyb9916@naver.com",
          },
          EMAILJS_PUBLIC_KEY
        );
        console.log("Email sent successfully");
      } catch (emailErr) {
        console.log("Email error:", emailErr);
      }

      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormName("");
        setFormPhone("");
        setFormService("");
        setFormDate("");
        setFormTime("");
        setFormMessage("");
      }, 4000);
    } catch (err) {
      console.error("Submit error:", err);
    } finally {
      setFormLoading(false);
    }
  };

  const formatPhone = (value: string) => {
    return value.replace(/[^\d]/g, "");
  };

  const [c] = useContent();

  return (
    <div style={{ fontFamily: sans, color: "#111218" }} className="bg-white">

      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg border-b border-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center justify-between h-[68px]">
          <a href="/" className="no-underline" aria-label="동행환경 홈으로">
            <span style={{ fontFamily: serif, fontSize: "1.35rem", fontWeight: 600, letterSpacing: "-0.02em" }} className="text-gray-900">
              {c.company.name}<span className="text-accent">.</span>
            </span>
            <span className="text-[0.58rem] bg-accent text-white px-[7px] py-[2px] tracking-widest font-medium ml-0.5">{c.company.badge}</span>
          </a>

          <div className="hidden md:flex items-center gap-9">
            {c.nav.links.map((l) => (
              <a key={l} href={`#${l}`} className="text-[0.8rem] font-normal text-gray-400 no-underline tracking-wide hover:text-gray-900 transition-colors duration-200">
                {l}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href={`tel:${c.company.phone}`} className="text-[0.78rem] text-gray-400 no-underline font-normal">{c.company.phone}</a>
            <a href="#예약" className="text-[0.8rem] font-medium py-2.5 px-5 bg-gray-900 text-white no-underline tracking-wider hover:bg-accent transition-colors duration-200">
              {c.nav.ctaButton}
            </a>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-menu" role="menu" className="md:hidden bg-white px-5 pb-7 pt-5 border-t border-black/5 flex flex-col gap-5">
            {c.nav.links.map((l) => (
              <a key={l} href={`#${l}`} role="menuitem" onClick={() => setMenuOpen(false)} className="text-[0.9rem] text-gray-900 no-underline">{l}</a>
            ))}
            <a href="#예약" role="menuitem" onClick={() => setMenuOpen(false)} className="text-[0.85rem] font-medium py-3 text-center bg-gray-900 text-white no-underline">{c.nav.ctaButton}</a>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <img
          src={c.company.heroImage}
          alt="맑고 깨끗한 실내 공간"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 to-black/30" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 pb-16 md:pb-20 w-full">
          <div className="max-w-[600px]">
            <p className="text-[0.7rem] tracking-[0.22em] text-white/50 mb-7 font-normal">{c.company.slogan}</p>
            <h1 style={{ fontFamily: serif }} className="text-[clamp(2.8rem,5.5vw,4.8rem)] font-semibold text-white leading-[1.12] tracking-tight mb-6">
              {c.company.heroTitle.split('\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {i === 1 ? <span className="font-light italic">{line}</span> : line}
                </span>
              ))}
            </h1>
            <p className="text-base text-white/60 leading-relaxed mb-10 font-light max-w-[440px]">
              {c.company.heroDesc.split('\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>
            <div className="flex gap-3.5 flex-wrap">
              <a href="#예약" className="inline-flex items-center gap-2.5 py-3.5 px-8 bg-accent text-white no-underline text-[0.85rem] font-medium tracking-wider hover:bg-accent/90 transition-colors duration-200">
                {c.company.ctaButtonText} <ArrowRight size={14} />
              </a>
              <a href="#서비스" className="inline-flex items-center gap-2.5 py-3.5 px-8 bg-white/10 text-white no-underline text-[0.85rem] font-normal tracking-wider border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-colors duration-200">
                {c.company.serviceButtonText}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom stat strip */}
        <div className="absolute bottom-0 right-0 left-0 z-20">
          <div className="max-w-[1280px] mx-auto px-5 md:px-10">
            <div className="flex justify-end">
              <div className="grid grid-cols-2 md:grid-cols-4 bg-white/95 backdrop-blur-sm">
                {c.stats.map(({ value, label }) => (
                  <div key={label} className="py-5 px-5 md:px-7 text-center border-l border-black/5 first:border-l-0">
                    <p style={{ fontFamily: serif }} className="text-xl md:text-[1.4rem] font-semibold text-gray-900 mb-0.5">{value}</p>
                    <p className="text-[0.65rem] text-gray-400 tracking-widest font-normal">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRAND STRIP ── */}
      <section className="bg-[#f8f8f9] border-y border-black/5 py-4 px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-center gap-6 md:gap-12">
          <p className="text-[0.68rem] text-gray-300 tracking-[0.2em] font-medium hidden sm:block">{c.brandStrip.prefix}</p>
          {c.brandStrip.brands.map((b) => (
            <span key={b} className="text-[0.75rem] text-gray-300 font-medium tracking-wide">{b}</span>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="서비스" className="py-20 md:py-[120px] px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-16">
            <div>
              <p className="text-[0.7rem] tracking-[0.2em] text-accent mb-4 font-medium">{c.services.sectionTitle}</p>
              <h2 style={{ fontFamily: serif }} className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold text-gray-900 leading-[1.15] tracking-tight">
                {c.services.heading.split('\n').map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </h2>
            </div>
            <p className="text-[0.88rem] text-gray-400 leading-relaxed max-w-[320px] font-light">
              {c.services.description}
            </p>
          </div>

          {/* Service tabs */}
          <div className="flex overflow-x-auto border-b border-black/10 mb-14 -mb-px">
            {c.services.items.map((s, i) => (
              <button
                key={s.num}
                onClick={() => setActiveService(i)}
                role="tab"
                aria-selected={activeService === i}
                className={`shrink-0 px-5 md:px-7 py-3 text-[0.82rem] bg-transparent border-b-2 transition-all duration-200 tracking-wide cursor-pointer ${
                  activeService === i
                    ? "font-medium text-gray-900 border-accent"
                    : "font-normal text-gray-400 border-transparent"
                }`}
              >
                <span className={`text-[0.65rem] block tracking-widest mb-0.5 ${activeService === i ? "text-accent" : "text-gray-300"}`}>{s.num}</span>
                {s.title}
              </button>
            ))}
          </div>

          {/* Active service */}
          <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-2 gap-0 bg-[#f8f8f9]">
            <div className="p-8 md:p-14 flex flex-col justify-center">
              <p className="text-[0.68rem] tracking-[0.18em] text-gray-300 mb-5 font-normal">{c.services.items[activeService].subtitle}</p>
              <h3 style={{ fontFamily: serif }} className="text-2xl md:text-[2rem] font-semibold text-gray-900 mb-6 tracking-tight">{c.services.items[activeService].title}</h3>
              <p className="text-[0.9rem] text-gray-500 leading-relaxed mb-10 font-light">{c.services.items[activeService].desc}</p>
              <a href="#예약" className="inline-flex items-center gap-2 text-[0.8rem] font-medium text-accent no-underline tracking-wide hover:gap-3 transition-all duration-200">
                {c.services.items[activeService].cta} <ArrowRight size={13} />
              </a>
            </div>
            <div className="h-[320px] md:h-[440px] overflow-hidden">
              <img
                key={activeService}
                src={c.services.items[activeService].image}
                alt={c.services.items[activeService].title}
                loading="lazy"
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section id="프로세스" className="py-20 md:py-[120px] px-5 md:px-10 bg-gray-900">
        <div className="max-w-[1280px] mx-auto">
          <div className="mb-16 md:mb-[72px] text-center">
            <p className="text-[0.7rem] tracking-[0.2em] text-white/30 mb-4">{c.process.sectionTitle}</p>
            <h2 style={{ fontFamily: serif }} className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold text-white tracking-tight leading-[1.15]">
              {c.process.heading.split('\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06]">
            {c.process.steps.map(({ num, title, desc }) => (
              <div key={num} className="bg-gray-900 p-10 md:p-[52px] md:px-11">
                <p className="text-[0.65rem] tracking-[0.2em] text-accent mb-5 font-medium">{num}</p>
                <h3 style={{ fontFamily: serif }} className="text-[1.3rem] font-medium text-white mb-4 tracking-tight">{title}</h3>
                <p className="text-[0.85rem] text-white/45 leading-relaxed font-light">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE ── */}
      <section className="py-20 md:py-[120px] px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
          <div className="relative">
            <img
              src={c.feature.image}
              alt={c.feature.imageAlt}
              loading="lazy"
              className="w-full h-[400px] md:h-[520px] object-cover"
            />
            <div className="absolute bottom-[-24px] right-[-24px] bg-accent p-7 max-w-[180px]">
              <p style={{ fontFamily: serif }} className="text-[2.2rem] font-bold text-white leading-none">{c.feature.statValue}</p>
              <p className="text-[0.62rem] text-white/65 tracking-[0.12em] mt-1.5">{c.feature.statLabel}</p>
            </div>
          </div>
          <div>
            <p className="text-[0.7rem] tracking-[0.2em] text-accent mb-5 font-medium">{c.feature.sectionTitle}</p>
            <h2 style={{ fontFamily: serif }} className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold text-gray-900 leading-[1.2] mb-9 tracking-tight">
              {c.feature.heading.split('\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {i === 1 ? <span className="font-light italic">{line}</span> : line}
                </span>
              ))}
            </h2>
            <div className="flex flex-col gap-6">
              {c.feature.items.map(({ title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-5 h-5 bg-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={11} color="#fff" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-[0.88rem] font-medium text-gray-900 mb-1">{title}</p>
                    <p className="text-[0.82rem] text-gray-400 leading-[1.8] font-light">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="후기" className="py-20 md:py-[120px] px-5 md:px-10 bg-[#f8f8f9]">
        <div className="max-w-[1280px] mx-auto">
          <div className="mb-16 text-center">
            <p className="text-[0.7rem] tracking-[0.2em] text-accent mb-4 font-medium">{c.testimonials.sectionTitle}</p>
            <h2 style={{ fontFamily: serif }} className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold text-gray-900 tracking-tight leading-[1.15]">
              {c.testimonials.heading.split('\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/[0.06]">
            {c.testimonials.items.map(({ name, role, rating, quote, avatar }) => (
              <article key={name} className="bg-white p-9 md:p-10 flex flex-col">
                <div className="flex gap-0.5 mb-7">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} size={13} fill="#2563be" color="#2563be" />
                  ))}
                </div>
                <blockquote style={{ fontFamily: serif }} className="text-[0.95rem] text-gray-900 leading-relaxed flex-1 mb-8 font-normal italic">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3 pt-6 border-t border-black/5">
                  <img src={`https://images.unsplash.com/${avatar}?w=80&h=80&fit=crop&auto=format`}
                    alt={name} loading="lazy" className="w-[38px] h-[38px] rounded-full object-cover" />
                  <div>
                    <p className="text-[0.82rem] font-medium text-gray-900">{name}</p>
                    <p className="text-[0.72rem] text-gray-400 mt-px">{role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="요금제" className="py-20 md:py-[120px] px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="mb-16 text-center">
            <p className="text-[0.7rem] tracking-[0.2em] text-accent mb-4 font-medium">{c.pricing.sectionTitle}</p>
            <h2 style={{ fontFamily: serif }} className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold text-gray-900 tracking-tight leading-[1.15]">
              {c.pricing.heading.split('\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/[0.06]">
            {c.pricing.plans.map(({ name, nameEn, price, unit, desc, features, cta, highlight }) => (
              <div key={name} className={`${highlight ? "bg-gray-900" : "bg-white"} p-10 md:p-[52px] md:px-11 flex flex-col relative overflow-hidden`}>
                {highlight && (
                  <div className="absolute top-6 right-6 bg-accent px-3 py-1">
                    <span className="text-[0.6rem] text-white tracking-[0.12em] font-medium">인기</span>
                  </div>
                )}
                <p className={`text-[0.65rem] tracking-[0.18em] mb-1.5 font-normal ${highlight ? "text-white/35" : "text-gray-300"}`}>
                  {nameEn.toUpperCase()}
                </p>
                <p style={{ fontFamily: serif }} className={`text-[1.1rem] font-semibold mb-6 tracking-tight ${highlight ? "text-white" : "text-gray-900"}`}>
                  {name}
                </p>
                <div className="mb-2">
                  <span style={{ fontFamily: serif }} className={`text-[2rem] font-semibold ${highlight ? "text-white" : "text-gray-900"}`}>{price}</span>
                  <span className={`text-[0.75rem] ml-1.5 ${highlight ? "text-white/40" : "text-gray-400"}`}>{unit}</span>
                </div>
                <p className={`text-[0.8rem] leading-[1.7] mb-8 font-light ${highlight ? "text-white/45" : "text-gray-400"}`}>{desc}</p>
                <div className="flex-1 flex flex-col gap-3 mb-9">
                  {features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <div className={`w-4 h-4 flex items-center justify-center shrink-0 ${highlight ? "bg-accent/35" : "bg-accent/[0.08]"}`}>
                        <Check size={9} color="#2563be" strokeWidth={2.5} />
                      </div>
                      <span className={`text-[0.8rem] font-light ${highlight ? "text-white/70" : "text-gray-500"}`}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="#예약" className={`block text-center py-3.5 text-[0.8rem] font-medium tracking-widest no-underline transition-colors duration-200 ${
                  highlight
                    ? "bg-accent text-white hover:bg-accent/90"
                    : "bg-transparent text-gray-900 border border-black/[0.15] hover:bg-[#f3f3f5]"
                }`}>
                  {cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-14 md:py-20 px-5 md:px-10 pb-20 md:pb-[120px] bg-[#f8f8f9]">
        <div className="max-w-[760px] mx-auto">
          <div className="text-center mb-14">
            <p className="text-[0.7rem] tracking-[0.2em] text-accent mb-4 font-medium">{c.faq.sectionTitle}</p>
            <h2 style={{ fontFamily: serif }} className="text-2xl font-semibold text-gray-900 tracking-tight">{c.faq.heading}</h2>
          </div>
          <div className="flex flex-col">
            {c.faq.items.map(({ question, answer }, i) => (
              <div key={i} className="border-t border-black/10">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-answer-${i}`}
                  className="w-full flex justify-between items-center py-[22px] bg-transparent border-none cursor-pointer text-left"
                >
                  <span className="text-[0.88rem] font-medium text-gray-900">{question}</span>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform duration-300 shrink-0 ml-4 ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div id={`faq-answer-${i}`} role="region" className="pb-6">
                    <p className="text-[0.85rem] text-gray-400 leading-relaxed font-light">{answer}</p>
                  </div>
                )}
              </div>
            ))}
            <div className="border-t border-black/10" />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="예약" className="relative py-20 md:py-[120px] px-5 md:px-10 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src={c.cta.backgroundImage}
            alt="" className="w-full h-full object-cover grayscale-[60%]" />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
          <div>
            <p className="text-[0.7rem] tracking-[0.2em] text-white/35 mb-5 font-normal">{c.cta.sectionTitle}</p>
            <h2 style={{ fontFamily: serif }} className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold text-white leading-[1.15] tracking-tight mb-5">
              {c.cta.heading.split('\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h2>
            <p className="text-[0.88rem] text-white/45 leading-relaxed font-light">
              {c.cta.description.split('\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>
          </div>
          <div className="bg-white/[0.04] border border-white/10 p-9 md:p-10">
            <p className="text-[0.8rem] font-medium text-white mb-6">{c.cta.formTitle}</p>
            {formSubmitted ? (
              <div className="text-center py-8">
                <p className="text-white text-lg font-medium mb-2">{c.cta.formSuccessTitle}</p>
                <p className="text-white/50 text-sm">{c.cta.formSuccessDesc}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="form-name" className="sr-only">이름</label>
                    <input
                      id="form-name"
                      type="text"
                      placeholder="이름"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="p-3.5 bg-white/[0.06] border border-white/10 text-white text-[0.82rem] outline-none w-full placeholder:text-white/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="form-phone" className="sr-only">연락처</label>
                    <input
                      id="form-phone"
                      type="tel"
                      placeholder="연락처"
                      required
                      value={formPhone}
                      onChange={(e) => setFormPhone(formatPhone(e.target.value))}
                      className="p-3.5 bg-white/[0.06] border border-white/10 text-white text-[0.82rem] outline-none w-full placeholder:text-white/30"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="form-service" className="sr-only">서비스 선택</label>
                  <select
                    id="form-service"
                    required
                    value={formService}
                    onChange={(e) => setFormService(e.target.value)}
                    className="p-3.5 bg-white/[0.06] border border-white/10 text-[0.82rem] outline-none w-full text-white/60"
                  >
                    <option value="" style={{ color: "#111", background: "#fff" }}>서비스 선택</option>
                    {c.cta.serviceOptions.map((opt) => (
                      <option key={opt} style={{ color: "#111", background: "#fff" }}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="form-date" className="sr-only">희망 날짜</label>
                    <input
                      id="form-date"
                      type="date"
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                      className="p-3.5 bg-white/[0.06] border border-white/10 text-white text-[0.82rem] outline-none w-full placeholder:text-white/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="form-time" className="sr-only">희망 시간</label>
                    <select
                      id="form-time"
                      value={formTime}
                      onChange={(e) => setFormTime(e.target.value)}
                      className="p-3.5 bg-white/[0.06] border border-white/10 text-[0.82rem] outline-none w-full text-white/60"
                    >
                      <option value="" style={{ color: "#111", background: "#fff" }}>시간 선택</option>
                      <option value="09:00" style={{ color: "#111", background: "#fff" }}>09:00</option>
                      <option value="10:00" style={{ color: "#111", background: "#fff" }}>10:00</option>
                      <option value="11:00" style={{ color: "#111", background: "#fff" }}>11:00</option>
                      <option value="13:00" style={{ color: "#111", background: "#fff" }}>13:00</option>
                      <option value="14:00" style={{ color: "#111", background: "#fff" }}>14:00</option>
                      <option value="15:00" style={{ color: "#111", background: "#fff" }}>15:00</option>
                      <option value="16:00" style={{ color: "#111", background: "#fff" }}>16:00</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="form-message" className="sr-only">추가 메모</label>
                  <textarea
                    id="form-message"
                    placeholder="추가 메모 (선택사항)"
                    rows={3}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="p-3.5 bg-white/[0.06] border border-white/10 text-white text-[0.82rem] outline-none w-full placeholder:text-white/30 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={formLoading}
                  className="mt-2 py-[15px] bg-accent text-white border-none text-[0.82rem] font-medium tracking-widest cursor-pointer hover:bg-accent/90 transition-colors duration-200 disabled:opacity-50"
                >
                  {formLoading ? "처리 중..." : "견적 요청"}
                </button>
              </form>
            )}
            <p className="text-[0.7rem] text-white/25 mt-3.5 leading-relaxed">
              {c.cta.formPrivacy}
            </p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0a0b0f] pt-16 px-5 md:px-10 pb-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-14">
            <div>
              <p style={{ fontFamily: serif }} className="text-[1.35rem] font-semibold text-white mb-4">
                {c.company.name}<span className="text-accent">.</span>
              </p>
              <p className="text-[0.8rem] text-white/30 leading-relaxed font-light mb-6 max-w-[240px]">
                {c.company.companyFull.split('\n').map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { icon: <Phone size={12} />, text: c.company.phone },
                  { icon: <Mail size={12} />, text: c.company.email },
                  { icon: <MapPin size={12} />, text: c.company.address },
                ].map(({ icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-[0.75rem] text-white/30">
                    {icon} {text}
                  </div>
                ))}
              </div>
            </div>
            {[
              { t: "서비스", ls: [{ text: "후드청소", href: "#서비스" }, { text: "특수청소", href: "#서비스" }, { text: "에어컨청소", href: "#서비스" }, { text: "학교 청소", href: "#서비스" }, { text: "정기 관리", href: "#서비스" }] },
              { t: "회사 소개", ls: [{ text: "동행환경 소개", href: "#" }, { text: "청소 전문가", href: "#" }, { text: "채용 안내", href: "#" }, { text: "언론 보도", href: "#" }, { text: "블로그", href: "#" }] },
              { t: "고객 지원", ls: [{ text: "서비스 예약", href: "#예약" }, { text: "예약 관리", href: "/reservation-manage" }, { text: "자주 묻는 질문", href: "#faq" }, { text: "1:1 문의", href: "/inquiry" }, { text: "만족 보장제", href: "/guarantee" }] },
            ].map(({ t, ls }) => (
              <div key={t}>
                <p className="text-[0.65rem] tracking-[0.18em] text-white/25 mb-5 font-medium">{t}</p>
                <div className="flex flex-col gap-3">
                  {ls.map((l) => (
                    <Link key={l.text} to={l.href} className="text-[0.78rem] text-white/35 no-underline font-light hover:text-white/70 transition-colors duration-200">
                      {l.text}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="pt-7 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-[0.7rem] text-white/20">{c.company.copyright}</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="text-[0.7rem] text-white/25 no-underline hover:text-white/50 transition-colors duration-200">
                개인정보처리방침
              </Link>
              <Link to="/terms" className="text-[0.7rem] text-white/25 no-underline hover:text-white/50 transition-colors duration-200">
                이용약관
              </Link>
              <Link to="/cookies" className="text-[0.7rem] text-white/25 no-underline hover:text-white/50 transition-colors duration-200">
                쿠키 설정
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
