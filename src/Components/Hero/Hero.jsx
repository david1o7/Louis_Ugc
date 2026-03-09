import { useState, useEffect, useRef } from "react";
import img from "../../assets/image.jpg"
const THEME = {
  navy: "#0D1B2A",
  navyMid: "#1a2e45",
  navyLight: "#243b55",
  cream: "#F5F0E8",
  creamDark: "#EDE5D4",
  tan: "#C9A96E",
  tanLight: "#D4B98A",
  tanDark: "#A8844A",
  black: "#080C10",
  white: "#FAFAF8",
  textLight: "#D4C9B5",
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${THEME.navy};
    color: ${THEME.cream};
    font-family: 'DM Sans', sans-serif;
    overflow-x: hidden;
  }

  .ugc-root {
    background: ${THEME.navy};
    min-height: 100vh;
  }

  /* NAV */
  .nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 22px 48px;
    background: transparent;
    transition: background 0.4s ease, backdrop-filter 0.4s ease;
  }
  .nav.scrolled {
    background: rgba(13, 27, 42, 0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(201, 169, 110, 0.15);
  }
  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: ${THEME.tan};
    letter-spacing: 0.05em;
  }
  .nav-links {
    display: flex;
    gap: 36px;
    list-style: none;
  }
  .nav-links a {
    color: ${THEME.textLight};
    text-decoration: none;
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: ${THEME.tan}; }

  .nav-cta {
    background: transparent;
    border: 1px solid ${THEME.tan};
    color: ${THEME.tan};
    padding: 10px 24px;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.25s;
  }
  .nav-cta:hover {
    background: ${THEME.tan};
    color: ${THEME.navy};
  }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    position: relative;
    overflow: hidden;
  }

  .hero-left {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 140px 64px 80px 64px;
    position: relative;
    z-index: 2;
  }

  .hero-eyebrow {
    font-size: 11px;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: ${THEME.tan};
    font-weight: 500;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .hero-eyebrow::before {
    content: '';
    width: 32px;
    height: 1px;
    background: ${THEME.tan};
  }

  .hero-headline {
    font-family: 'Playfair Display', serif;
    font-size: clamp(48px, 5.5vw, 76px);
    font-weight: 900;
    line-height: 1.05;
    color: ${THEME.cream};
    margin-bottom: 8px;
  }
  .hero-headline em {
    font-style: italic;
    color: ${THEME.tan};
  }

  .hero-sub {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 4vw, 56px);
    font-weight: 400;
    font-style: italic;
    color: ${THEME.textLight};
    line-height: 1.1;
    margin-bottom: 32px;
  }

  .hero-bio {
    font-size: 15px;
    font-weight: 300;
    color: ${THEME.textLight};
    line-height: 1.75;
    max-width: 420px;
    margin-bottom: 48px;
    border-left: 2px solid ${THEME.tan};
    padding-left: 20px;
  }

  .hero-actions {
    display: flex;
    gap: 16px;
    align-items: center;
  }

  .btn-primary {
    background: ${THEME.tan};
    color: ${THEME.navy};
    border: none;
    padding: 16px 36px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.25s;
  }
  .btn-primary:hover {
    background: ${THEME.tanLight};
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(201,169,110,0.25);
  }

  .btn-ghost {
    background: transparent;
    border: none;
    color: ${THEME.cream};
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0.08em;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: color 0.2s;
    text-decoration: none;
  }
  .btn-ghost:hover { color: ${THEME.tan}; }
  .btn-ghost .arrow { transition: transform 0.2s; }
  .btn-ghost:hover .arrow { transform: translateX(4px); }

  .hero-right {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 100px 48px 60px 32px;
    background: ${THEME.navy};
  }

  .hero-img-frame-outer {
    position: relative;
    width: 100%;
    max-width: 400px;
  }

  /* Decorative corner border offset behind the photo */
  .hero-img-frame-outer::before {
    content: '';
    position: absolute;
    top: -14px;
    left: -14px;
    right: 14px;
    bottom: 14px;
    border: 1px solid rgba(201,169,110,0.35);
    z-index: 0;
    pointer-events: none;
  }

  /* Tan accent bar on the right edge */
  .hero-img-frame-outer::after {
    content: '';
    position: absolute;
    top: 20px;
    bottom: 20px;
    right: -6px;
    width: 3px;
    background: linear-gradient(to bottom, transparent, ${THEME.tan}, transparent);
    z-index: 3;
  }

  .hero-img-wrap {
    position: relative;
    width: 100%;
    z-index: 1;
    overflow: hidden;
    line-height: 0;
  }

  .hero-img-wrap img {
    width: 100%;
    height: auto;
    display: block;
    filter: saturate(0.88);
  }

  /* Subtle gradient fade at the bottom to blend into navy */
  .hero-img-overlay {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 30%;
    background: linear-gradient(to top, ${THEME.navy} 0%, transparent 100%);
    z-index: 2;
    pointer-events: none;
  }

  /* Left-side fade to blend into hero text */
  .hero-img-left-fade {
    position: absolute;
    top: 0; left: 0;
    width: 40%;
    height: 100%;
    background: linear-gradient(to right, ${THEME.navy} 0%, transparent 100%);
    z-index: 2;
    pointer-events: none;
  }

  .hero-stat-bar {
    position: absolute;
    bottom: 48px;
    left: 48px;
    right: 48px;
    display: flex;
    gap: 0;
    z-index: 10;
  }

  /* STATS BAR */
  .stats-section {
    background: ${THEME.black};
    border-top: 1px solid rgba(201,169,110,0.2);
    border-bottom: 1px solid rgba(201,169,110,0.2);
    padding: 0;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
  }

  .stat-item {
    padding: 48px 40px;
    border-right: 1px solid rgba(201,169,110,0.12);
    position: relative;
    overflow: hidden;
    transition: background 0.3s;
  }
  .stat-item:last-child { border-right: none; }
  .stat-item:hover { background: rgba(201,169,110,0.04); }

  .stat-number {
    font-family: 'Playfair Display', serif;
    font-size: 48px;
    font-weight: 700;
    color: ${THEME.tan};
    line-height: 1;
    margin-bottom: 8px;
  }
  .stat-label {
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: ${THEME.textLight};
    font-weight: 400;
  }
  .stat-accent {
    position: absolute;
    bottom: 0; left: 40px;
    width: 32px; height: 2px;
    background: ${THEME.tan};
    opacity: 0;
    transition: opacity 0.3s;
  }
  .stat-item:hover .stat-accent { opacity: 1; }

  /* SERVICES */
  .services-section {
    padding: 120px 64px;
    background: ${THEME.navy};
    position: relative;
  }

  .section-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 72px;
  }

  .section-eyebrow {
    font-size: 11px;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: ${THEME.tan};
    font-weight: 500;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .section-eyebrow::before {
    content: '';
    width: 24px;
    height: 1px;
    background: ${THEME.tan};
  }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 4vw, 54px);
    font-weight: 700;
    color: ${THEME.cream};
    line-height: 1.1;
  }
  .section-title em {
    font-style: italic;
    color: ${THEME.tan};
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    background: rgba(201,169,110,0.1);
  }

  .service-card {
    background: ${THEME.navyMid};
    padding: 48px 40px;
    position: relative;
    overflow: hidden;
    transition: background 0.3s;
    cursor: default;
  }
  .service-card:hover { background: ${THEME.navyLight}; }

  .service-number {
    font-family: 'Playfair Display', serif;
    font-size: 64px;
    font-weight: 700;
    color: rgba(201,169,110,0.12);
    line-height: 1;
    position: absolute;
    top: 24px;
    right: 32px;
    transition: color 0.3s;
  }
  .service-card:hover .service-number {
    color: rgba(201,169,110,0.22);
  }

  .service-icon {
    width: 44px;
    height: 44px;
    border: 1px solid rgba(201,169,110,0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 28px;
    font-size: 20px;
    color: ${THEME.tan};
    transition: border-color 0.3s, background 0.3s;
  }
  .service-card:hover .service-icon {
    border-color: ${THEME.tan};
    background: rgba(201,169,110,0.08);
  }

  .service-title {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: ${THEME.cream};
    margin-bottom: 16px;
  }

  .service-desc {
    font-size: 14px;
    color: ${THEME.textLight};
    line-height: 1.7;
    font-weight: 300;
  }

  .service-bar {
    position: absolute;
    bottom: 0; left: 0;
    height: 2px;
    width: 0;
    background: ${THEME.tan};
    transition: width 0.4s ease;
  }
  .service-card:hover .service-bar { width: 100%; }

  /* NICHES */
  .niches-section {
    background: ${THEME.creamDark};
    padding: 100px 64px;
  }
  .niches-section .section-eyebrow { color: ${THEME.tanDark}; }
  .niches-section .section-eyebrow::before { background: ${THEME.tanDark}; }
  .niches-section .section-title { color: ${THEME.navy}; }
  .niches-section .section-title em { color: ${THEME.tanDark}; }

  .niches-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 48px;
  }

  .niche-pill {
    padding: 14px 28px;
    border: 1px solid rgba(13,27,42,0.2);
    color: ${THEME.navy};
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    background: transparent;
    transition: all 0.25s;
    cursor: default;
  }
  .niche-pill:hover {
    background: ${THEME.navy};
    color: ${THEME.tan};
    border-color: ${THEME.navy};
  }

  /* CONTACT */
  .contact-section {
    background: ${THEME.black};
    padding: 120px 64px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
    border-top: 1px solid rgba(201,169,110,0.15);
  }

  .contact-left .section-title { color: ${THEME.cream}; }

  .contact-tagline {
    font-size: 15px;
    color: ${THEME.textLight};
    line-height: 1.75;
    font-weight: 300;
    margin-top: 24px;
    margin-bottom: 40px;
    max-width: 440px;
  }

  .contact-links {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .contact-link {
    display: flex;
    align-items: center;
    gap: 16px;
    color: ${THEME.textLight};
    text-decoration: none;
    font-size: 14px;
    font-weight: 300;
    letter-spacing: 0.05em;
    padding: 16px 20px;
    border: 1px solid rgba(201,169,110,0.1);
    transition: all 0.25s;
  }
  .contact-link:hover {
    border-color: rgba(201,169,110,0.4);
    color: ${THEME.tan};
    background: rgba(201,169,110,0.04);
  }

  .contact-link-icon {
    width: 36px;
    height: 36px;
    background: rgba(201,169,110,0.08);
    border: 1px solid rgba(201,169,110,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }

  .contact-right {
    background: ${THEME.navyMid};
    padding: 48px;
    border: 1px solid rgba(201,169,110,0.12);
  }

  .contact-form-title {
    font-family: 'Playfair Display', serif;
    font-size: 24px;
    color: ${THEME.cream};
    margin-bottom: 32px;
    font-weight: 600;
  }

  .form-group {
    margin-bottom: 20px;
  }

  .form-label {
    display: block;
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: ${THEME.tan};
    margin-bottom: 8px;
    font-weight: 500;
  }

  .form-input {
    width: 100%;
    background: rgba(13,27,42,0.6);
    border: 1px solid rgba(201,169,110,0.2);
    color: ${THEME.cream};
    padding: 14px 16px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 300;
    outline: none;
    transition: border-color 0.2s;
  }
  .form-input:focus { border-color: ${THEME.tan}; }
  .form-input::placeholder { color: rgba(213,201,181,0.35); }

  textarea.form-input { resize: vertical; min-height: 120px; }

  .form-submit {
    width: 100%;
    background: ${THEME.tan};
    color: ${THEME.navy};
    border: none;
    padding: 16px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.25s;
    margin-top: 8px;
  }
  .form-submit:hover {
    background: ${THEME.tanLight};
    box-shadow: 0 8px 24px rgba(201,169,110,0.2);
  }

  /* FOOTER */
  .footer {
    background: ${THEME.black};
    border-top: 1px solid rgba(201,169,110,0.1);
    padding: 40px 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .footer-logo {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    font-weight: 700;
    color: ${THEME.tan};
  }

  .footer-copy {
    font-size: 12px;
    color: rgba(213,201,181,0.4);
    letter-spacing: 0.05em;
  }

  .hero-img-placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, ${THEME.navyMid} 0%, ${THEME.navyLight} 100%);
    border-left: 1px dashed rgba(201,169,110,0.3);
    gap: 16px;
  }
  .hero-img-placeholder-icon {
    width: 72px;
    height: 72px;
    border: 2px dashed rgba(201,169,110,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    color: ${THEME.tan};
    opacity: 0.7;
  }
  .hero-img-placeholder-text {
    font-size: 12px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(201,169,110,0.5);
    font-weight: 500;
    text-align: center;
    max-width: 200px;
    line-height: 1.6;
  }
  .hero-img-placeholder-sub {
    font-size: 11px;
    color: rgba(213,201,181,0.3);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }


  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .fade-up {
    opacity: 0;
    animation: fadeUp 0.8s ease forwards;
  }
  .delay-1 { animation-delay: 0.15s; }
  .delay-2 { animation-delay: 0.3s; }
  .delay-3 { animation-delay: 0.45s; }
  .delay-4 { animation-delay: 0.6s; }
  .delay-5 { animation-delay: 0.75s; }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .nav { padding: 20px 24px; }
    .nav-links { display: none; }
    .hero { grid-template-columns: 1fr; min-height: auto; }
    .hero-left { padding: 120px 28px 60px; }
    .hero-right { padding: 32px 28px 48px; justify-content: center; }
    .hero-img-frame-outer { max-width: 280px; }
    .hero-img-overlay {
      background: linear-gradient(to top, ${THEME.navy} 0%, rgba(13,27,42,0.3) 60%);
    }
    .stats-section { grid-template-columns: 1fr 1fr; }
    .stat-item:nth-child(2) { border-right: none; }
    .services-section { padding: 80px 28px; }
    .services-grid { grid-template-columns: 1fr; }
    .niches-section { padding: 80px 28px; }
    .contact-section { grid-template-columns: 1fr; padding: 80px 28px; gap: 48px; }
    .footer { padding: 32px 28px; flex-direction: column; gap: 12px; text-align: center; }
    .section-header { flex-direction: column; align-items: flex-start; gap: 16px; }
  }
`;

const clientPhoto = img; 

export default function UGCPortfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", brand: "", message: "" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleInput = (e) => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    const subject = encodeURIComponent(`Collaboration Inquiry from ${formData.brand || formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nBrand: ${formData.brand}\n\n${formData.message}`);
    window.open(`mailto:louishugc@gmail.com?subject=${subject}&body=${body}`);
  };

  const services = [
    {
      icon: "🎬",
      title: "UGC Video Content",
      desc: "Authentic, platform-native videos crafted to feel organic while strategically driving engagement and conversions for your brand.",
    },
    {
      icon: "📣",
      title: "Creative Ad Strategy",
      desc: "Hooks, angles, and storytelling frameworks built around what actually converts — not just what looks good.",
    },
    {
      icon: "🤝",
      title: "Brand Collaborations",
      desc: "Long-form and campaign partnerships across lifestyle, fashion, tech, and wellness verticals with proven track record.",
    },
  ];

  const niches = ["Lifestyle", "Fashion", "Tech", "Wellness", "Fitness", "Food & Beverage", "Beauty", "Travel"];

  return (
    <div className="ugc-root">
      <style>{styles}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-logo">Louis</div>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="nav-cta" onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>
          Let's Work Together
        </button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow fade-up">Louis | Male UGC Creator</div>
          <h1 className="hero-headline fade-up delay-1">
            Content that <em>Converts.</em>
          </h1>
          <p className="hero-sub fade-up delay-2">Not just looks good.</p>
          <p className="hero-bio fade-up delay-3">
            I’m a UGC creator specialising in authentic, high-energy content designed to convert. 
            I’ve created content across multiple niches including lifestyle, fashion, tech, and wellness, generating 3.6M+ views through brand collaborations.
             My focus is producing natural, relatable videos that feel native to the platform while helping brands drive real results. 
            Looking forward to creating something amazing together!
          </p>
          <div className="hero-actions fade-up delay-4">
            <button className="btn-primary" onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>
              Book a Collab
            </button>
            <a href="#services" className="btn-ghost">
              See Services <span className="arrow">→</span>
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-img-frame-outer">
            <div className="hero-img-wrap">
              {clientPhoto ? (
                <>
                  <img src={clientPhoto} alt="Louis - Male UGC Creator" />
                  <div className="hero-img-overlay" />
                  <div className="hero-img-left-fade" />
                </>
              ) : (
                <div className="hero-img-placeholder">
                  <div className="hero-img-placeholder-icon">📸</div>
                  <div className="hero-img-placeholder-text">Hero Photo Goes Here</div>
                  <div className="hero-img-placeholder-sub">Swap in your best shot</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        {[
          { number: "3.6M+", label: "Total Views" },
          { number: "4+", label: "Niches Covered" },
          { number: "100%", label: "Authentic Content" },
          { number: "∞", label: "Creative Energy" },
        ].map((s, i) => (
          <div className="stat-item" key={i}>
            <div className="stat-number">{s.number}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-accent" />
          </div>
        ))}
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">What I Do</div>
            <h2 className="section-title">Built to <em>Perform</em></h2>
          </div>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-number">0{i + 1}</div>
              <div className="service-icon">{s.icon}</div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
              <div className="service-bar" />
            </div>
          ))}
        </div>
      </section>

      {/* NICHES */}
      <section className="niches-section" id="about">
        <div className="section-eyebrow">My Expertise</div>
        <h2 className="section-title">Every <em>Niche.</em> Every Format.</h2>
        <div className="niches-grid">
          {niches.map((n, i) => (
            <div className="niche-pill" key={i}>{n}</div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-left">
          <div className="section-eyebrow" style={{ color: THEME.tan }}>Let's Create</div>
          <h2 className="section-title">Ready to <em>Collaborate?</em></h2>
          <p className="contact-tagline">
            Whether you're launching a product, scaling an ad campaign, or need fresh content 
            that actually resonates — let's build something together.
          </p>
          <div className="contact-links">
            <a href="mailto:louishugc@gmail.com" className="contact-link">
              <div className="contact-link-icon">✉</div>
              louishugc@gmail.com
            </a>
          </div>
        </div>

        <div className="contact-right">
          <h3 className="contact-form-title">Start a Conversation</h3>
          <div className="form-group">
            <label className="form-label">Your Name</label>
            <input className="form-input" name="name" placeholder="Jane Smith" value={formData.name} onChange={handleInput} />
          </div>
          <div className="form-group">
            <label className="form-label">Brand / Company</label>
            <input className="form-input" name="brand" placeholder="Acme Co." value={formData.brand} onChange={handleInput} />
          </div>
          <div className="form-group">
            <label className="form-label">Tell Me About Your Project</label>
            <textarea className="form-input" name="message" placeholder="What are you working on?" value={formData.message} onChange={handleInput} />
          </div>
          <button className="form-submit" onClick={handleSubmit}>Send Message →</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">Louis</div>
        <div className="footer-copy">© 2025 Louis · Male UGC Creator</div>
      </footer>
    </div>
  );
}
