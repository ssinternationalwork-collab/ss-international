"use client";
import { useEffect, useState } from "react";

const WORDS = ["Automotive", "Railways", "Architecture", "Mining", "Shipping", "Power"];

// Industrial imagery from SSI's existing project assets, not ALP Overseas photographs.
const HERO_IMAGES = [
  { src: "/seamless-vulcanization.png", position: "center 44%" },
  { src: "/products/automotive-profiles.png", position: "center center" },
  { src: "/products/sponge-rubber-profiles.png", position: "center center" },
];

const optimizedHeroImage = (src: string) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=1920&q=75`;

export default function HeroSection() {
  const [idx, setIdx] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setImageIndex((current) => (current + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setIdx(i => (i + 1) % WORDS.length);
        setAnimating(false);
      }, 400);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="ssi-home-hero" style={{
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      fontFamily: "var(--font-barlow)",
    }}>
      {/* Full-bleed industrial photographs instead of the former four-column collage. */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "#141414" }}>
        {HERO_IMAGES.map((image, i) => (
          <img
            key={image.src}
            src={optimizedHeroImage(image.src)}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            width={1920}
            height={1080}
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover", objectPosition: image.position, display: "block",
              opacity: imageIndex === i ? 1 : 0,
              transform: imageIndex === i ? "scale(1.04)" : "scale(1)",
              transition: "opacity 0.8s ease, transform 6s ease",
            }}
          />
        ))}
      </div>

      <div style={{
        position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
        background: "linear-gradient(to right, rgba(5,8,15,0.78) 0%, rgba(5,8,15,0.58) 50%, rgba(5,8,15,0.68) 100%)",
      }}/>

      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "linear-gradient(to bottom, rgba(5,8,15,0.35) 0%, rgba(5,8,15,0.4) 50%, rgba(5,8,15,0.75) 100%)",
      }}/>


      <div style={{
        position: "relative", zIndex: 2,
        flex: 1, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "120px 52px 60px",
      }}>
        <div style={{
          fontSize: "clamp(52px,7vw,96px)", fontWeight: 900,
          lineHeight: 0.93, letterSpacing: "-3px", textTransform: "uppercase",
        }}>
          <div style={{
            color: "#ffffff", marginBottom: 4,
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s",
          }}>Precision</div>

          <div style={{
            color: "rgba(255,255,255,0.35)", marginBottom: 4,
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.8s ease 0.45s, transform 0.8s ease 0.45s",
          }}>Sealing for</div>

          <div style={{
            height: "clamp(52px,7vw,96px)", overflow: "hidden",
            display: "flex", alignItems: "flex-end", justifyContent: "center",
            position: "relative",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
          }}>
            <div style={{
              color: "#1B91FF",
              transform: animating ? "translateY(-110%)" : "translateY(0)",
              opacity: animating ? 0 : 1,
              transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease",
              fontSize: "clamp(52px,7vw,96px)", fontWeight: 900,
              letterSpacing: "-3px", textTransform: "uppercase",
              lineHeight: 0.93, whiteSpace: "nowrap",
            }}>{WORDS[idx]}</div>

            <div style={{
              position: "absolute",
              bottom: -2,
              left: "50%",
              transform: "translateX(-50%)",
              width: animating ? "0%" : "min(280px, 40%)",
              height: 2,
              background: "#1B91FF",
              borderRadius: 2,
              opacity: 0.7,
              boxShadow: "0 0 12px rgba(27,145,255,0.6)",
              transition: "width 0.5s cubic-bezier(0.25,0.46,0.45,0.94) 0.1s",
            }}/>
          </div>
        </div>

        <p style={{
          color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.75,
          fontFamily: "var(--font-inter)", maxWidth: 560, margin: "32px auto 0",
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.7s ease 0.75s, transform 0.7s ease 0.75s",
        }}>
          Manufacturer of engineered rubber profiles, gaskets, and sealing solutions, delivering custom extruded and moulded products for demanding OEM applications.
        </p>

        <div style={{
          display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 44,
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.7s ease 0.85s, transform 0.7s ease 0.85s",
        }}>
          <a href='/products' style={{
            background: "#1B91FF", color: "#fff", border: "none",
            padding: "16px 36px", fontSize: 13, fontWeight: 700,
            letterSpacing: "0.5px", textTransform: "none",
            borderRadius: 50, cursor: "pointer",
            fontFamily: "var(--font-barlow)",
            display: "flex", alignItems: "center", gap: 8,
            transition: "background 0.2s ease, transform 0.2s ease",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "#0f7ae0";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "#1B91FF";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Explore Products
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7H11M7 3L11 7L7 11" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      <div style={{
        position: "absolute", bottom: 100, right: 40, zIndex: 3,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        opacity: loaded ? 1 : 0,
        transition: "opacity 0.7s ease 1.2s",
      }}>
        <span style={{
          color: "rgba(255,255,255,0.3)", fontSize: 8,
          letterSpacing: "3px", textTransform: "uppercase",
          fontFamily: "var(--font-inter)",
          writingMode: "vertical-rl",
        }}>Scroll</span>
        <div style={{
          width: 1, height: 40,
          background: "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)",
          animation: "scrollPulse 2s ease-in-out infinite",
        }}/>
      </div>

      <style>{`
        @keyframes scrollPulse{0%,100%{opacity:0.3;transform:scaleY(0.7)}50%{opacity:1;transform:scaleY(1)}}
        @media (prefers-reduced-motion: reduce){.ssi-hero-image{transition:none !important}}
      `}</style>
    </section>
  );
}
