import { useState, useEffect, useRef } from "react";

const COLORS = {
  rose: "#C2776A",
  roseLight: "#F5E8E4",
  roseDark: "#8B4E43",
  cream: "#FAF7F4",
  warm: "#E8DDD5",
  text: "#2C1F1A",
  muted: "#8A7068",
  gold: "#B8956A",
  white: "#ffffff",
};

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');`;

const services = [
  { num: "01", title: "Hair Services", desc: "Haircuts, styling, coloring, smoothening, keratin treatments, hair spa — customized for every hair type." },
  { num: "02", title: "Skin & Facials", desc: "Glow facials, clean-ups, hydration treatments, and skincare solutions for radiant, refreshed skin." },
  { num: "03", title: "Nail Studio", desc: "Trendy nail art, gel nails, manicures, and pedicures for the perfect polished look." },
  { num: "04", title: "Makeup & Bridal", desc: "Party makeup, bridal packages, engagement looks, and professional glam for your special moments." },
  { num: "05", title: "Waxing & Grooming", desc: "Comfortable and hygienic grooming services to help you feel confident every single day." },
];

const perks = [
  "Skilled and friendly beauty experts",
  "Hygienic and premium-quality products",
  "Trend-focused styling and treatments",
  "Comfortable, relaxing atmosphere",
  "Personalized beauty consultations",
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "1.25rem 4rem",
      background: scrolled ? "rgba(250,247,244,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(8px)" : "none",
      borderBottom: scrolled ? `1px solid ${COLORS.warm}` : "none",
      transition: "all 0.3s ease",
      display: "flex", justifyContent: "space-between", alignItems: "center",
    }}>
      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontStyle: "italic", color: COLORS.roseDark, fontWeight: 400 }}>
        Glow &amp; Grace
      </span>
      <div style={{ display: "flex", gap: "2rem" }}>
        {["Services", "About", "Book"].map(item => (
          <span key={item} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.muted, cursor: "pointer", fontWeight: 400 }}>
            {item}
          </span>
        ))}
      </div>
    </nav>
  );
}

function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  const fade = (delay) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  });

  return (
    <section style={{
      minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr",
      background: COLORS.cream, overflow: "hidden",
    }}>
      {/* Left */}
      <div style={{
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "8rem 3rem 5rem 4rem",
      }}>
        <p style={{ ...fade(0.1), fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: COLORS.rose, fontWeight: 500, marginBottom: "1.5rem" }}>
          Glow &amp; Grace Salon
        </p>
        <h1 style={{ ...fade(0.22), fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3rem,5vw,5.2rem)", fontWeight: 300, lineHeight: 1.08, color: COLORS.text, marginBottom: "1.5rem" }}>
          Your Self-Care<br />Moment<br />
          <em style={{ fontStyle: "italic", color: COLORS.rose }}>Starts Here</em>
        </h1>
        <p style={{ ...fade(0.38), fontFamily: "'DM Sans', sans-serif", fontSize: "15px", lineHeight: 1.85, color: COLORS.muted, maxWidth: "400px", marginBottom: "2.5rem", fontWeight: 300 }}>
          Fresh hair, glowing skin, perfect nails — all in one relaxing space designed just for you. Personalized beauty tailored to your style and lifestyle.
        </p>
        <div style={{ ...fade(0.52), display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Button variant="primary">Book Now</Button>
          <Button variant="outline">Explore Services</Button>
        </div>
      </div>

      {/* Right — decorative panel */}
      <div style={{ position: "relative", background: COLORS.warm, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", width: "380px", height: "380px", borderRadius: "50%", background: COLORS.roseLight, top: "8%", left: "8%", ...fade(0.1) }} />
        <div style={{ position: "absolute", width: "240px", height: "240px", borderRadius: "50%", background: "rgba(184,149,106,.14)", bottom: "12%", right: "12%", ...fade(0.25) }} />
        <div style={{ position: "absolute", width: "110px", height: "110px", borderRadius: "50%", background: COLORS.rose, opacity: 0.12, top: "58%", left: "18%", ...fade(0.4) }} />
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "2rem", ...fade(0.55) }}>
          <div style={{ width: "1px", height: "60px", background: COLORS.rose, margin: "0 auto 1.5rem" }} />
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.4rem,2.5vw,2.2rem)", fontStyle: "italic", color: COLORS.roseDark, fontWeight: 300, lineHeight: 1.5, display: "block", maxWidth: "270px" }}>
            "Helping women feel confident, refreshed, and beautiful"
          </span>
        </div>
      </div>
    </section>
  );
}

function About() {
  const [ref, visible] = useInView();
  const fade = (delay) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
  });
  return (
    <section ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", background: COLORS.white }}>
      {/* Rose panel */}
      <div style={{ background: COLORS.rose, padding: "5rem 3.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <p style={{ ...fade(0), fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: "1.5rem", fontWeight: 400 }}>Our Philosophy</p>
        <h2 style={{ ...fade(0.12), fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem,3.5vw,3.5rem)", fontWeight: 300, color: COLORS.white, lineHeight: 1.2, marginBottom: "1.5rem" }}>
          Beauty That<br /><em style={{ fontStyle: "italic" }}>Feels Like You</em>
        </h2>
        <p style={{ ...fade(0.24), fontFamily: "'DM Sans', sans-serif", fontSize: "14px", lineHeight: 1.9, color: "rgba(255,255,255,0.8)", fontWeight: 300 }}>
          At Glow &amp; Grace, we believe beauty is personal. Our salon is a welcoming space where you can relax, recharge, and leave feeling your absolute best. From trendy hair makeovers to skincare and bridal glam, our professionals create looks that enhance your natural beauty.
        </p>
      </div>
      {/* Perks panel */}
      <div style={{ padding: "5rem 3.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <p style={{ ...fade(0.1), fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: COLORS.rose, fontWeight: 500, marginBottom: "2rem" }}>Why clients love us</p>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {perks.map((p, i) => (
            <li key={p} style={{ ...fade(0.18 + i * 0.08), display: "flex", alignItems: "flex-start", gap: "14px", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", lineHeight: 1.7, color: COLORS.muted, fontWeight: 300 }}>
              <span style={{ display: "inline-block", width: "20px", height: "1px", background: COLORS.gold, flexShrink: 0, marginTop: "12px" }} />
              {p}
            </li>
          ))}
        </ul>
        <p style={{ ...fade(0.65), fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontStyle: "italic", color: COLORS.text, marginTop: "2rem", lineHeight: 1.6 }}>
          "Whether it's a quick touch-up or a full pampering session, we're here to make every visit special."
        </p>
      </div>
    </section>
  );
}

function Services() {
  const [ref, visible] = useInView(0.1);
  const [hovered, setHovered] = useState(null);
  return (
    <section ref={ref} style={{ padding: "6rem 4rem", background: COLORS.cream }}>
      <div style={{ textAlign: "center", marginBottom: "4rem", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.6s ease, transform 0.6s ease" }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: COLORS.rose, fontWeight: 500, display: "block", marginBottom: "1rem" }}>What we offer</span>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.5rem,4vw,4rem)", fontWeight: 300, color: COLORS.text }}>Our Beauty Services</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1px", background: COLORS.warm }}>
        {services.map((s, i) => (
          <div
            key={s.num}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: hovered === i ? COLORS.white : COLORS.cream,
              padding: "2.5rem 2rem",
              transition: "background 0.25s ease",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transitionDelay: `${0.1 + i * 0.07}s`,
            }}
          >
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", color: COLORS.roseLight, fontWeight: 300, lineHeight: 1, marginBottom: "1rem" }}>{s.num}</div>
            <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: COLORS.text, marginBottom: "0.75rem" }}>{s.title}</h3>
            <div style={{ width: "24px", height: "1px", background: COLORS.gold, marginBottom: "1rem" }} />
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", lineHeight: 1.85, color: COLORS.muted, fontWeight: 300 }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  const [ref, visible] = useInView();
  const fade = (delay) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
  });
  return (
    <section ref={ref} style={{
      background: COLORS.text, padding: "6rem 4rem",
      display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center",
    }}>
      <div>
        <span style={{ ...fade(0), fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: COLORS.gold, fontWeight: 500, display: "block", marginBottom: "1.5rem" }}>Ready?</span>
        <h2 style={{ ...fade(0.12), fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.5rem,4vw,4rem)", fontWeight: 300, color: COLORS.white, lineHeight: 1.2 }}>
          Your Next<br /><em style={{ fontStyle: "italic", color: COLORS.gold }}>Glow-Up</em><br />Awaits
        </h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "flex-start" }}>
        <p style={{ ...fade(0.2), fontFamily: "'DM Sans', sans-serif", fontSize: "14px", lineHeight: 1.9, color: "rgba(255,255,255,0.6)", fontWeight: 300 }}>
          Treat yourself to the beauty care you deserve. Book your appointment and enjoy a salon experience that's modern, relaxing, and all about you.
        </p>
        <div style={{ ...fade(0.32), display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Button variant="gold">Schedule Appointment</Button>
          <Button variant="ghost">Contact Us Today</Button>
        </div>
      </div>
    </section>
  );
}

function Button({ variant, children }) {
  const [hov, setHov] = useState(false);
  const styles = {
    primary: {
      background: hov ? COLORS.roseDark : COLORS.rose,
      color: COLORS.white,
      border: "none",
    },
    outline: {
      background: hov ? COLORS.text : "transparent",
      color: hov ? COLORS.cream : COLORS.text,
      border: `1px solid ${COLORS.text}`,
    },
    gold: {
      background: COLORS.gold,
      color: COLORS.white,
      border: "none",
    },
    ghost: {
      background: "transparent",
      color: "rgba(255,255,255,0.7)",
      border: "1px solid rgba(255,255,255,0.25)",
    },
  };
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        ...styles[variant],
        padding: "14px 32px",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "12px",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        cursor: "pointer",
        borderRadius: "2px",
        fontWeight: 500,
        transition: "all 0.2s ease",
      }}
    >
      {children}
    </button>
  );
}

function Footer() {
  return (
    <div style={{
      background: COLORS.text,
      borderTop: "1px solid rgba(255,255,255,0.08)",
      padding: "1.5rem 4rem",
      display: "flex", justifyContent: "space-between", alignItems: "center",
    }}>
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.05em" }}>
        © 2025 Glow &amp; Grace Salon. All rights reserved.
      </span>
      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontStyle: "italic", color: COLORS.gold }}>
        Glow &amp; Grace
      </span>
    </div>
  );
}

export default function GlowGraceSalon() {
  return (
    <>
      <style>{fonts}</style>
      <div style={{ fontFamily: "'DM Sans', sans-serif", background: COLORS.cream, color: COLORS.text, overflowX: "hidden" }}>
        <Navbar />
        <Hero />
        <About />
        <Services />
        <CTA />
        <Footer />
      </div>
    </>
  );
}
