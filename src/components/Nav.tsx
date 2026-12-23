"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/industries" },
  { label: "Products", href: "/products" },
  { label: "Quality", href: "/quality-assurance" },
  { label: "About", href: "/about" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (menuOpen || y < 140 || y < lastY - 5) setVisible(true);
      else if (y > lastY + 5) setVisible(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    if (window.innerWidth <= 960) document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <motion.nav
      className="ssi-nav"
      aria-label="Main navigation"
      animate={{ y: menuOpen || visible ? 0 : -120 }}
      initial={false}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      style={{ background: scrolled ? "rgba(255,255,255,0.98)" : "#FFFFFF" }}
    >
      <Link href="/" className="ssi-nav-logo" aria-label="SS International home" onClick={() => setMenuOpen(false)}>
        <img src="/logo_ssi_full.png" alt="SS International" width={190} height={92} />
      </Link>
      <div className="ssi-nav-links">
        {links.map((link) => (
          <Link href={link.href} key={link.href}>{link.label}</Link>
        ))}
      </div>
      <Link href="/contact" className="ssi-nav-cta">
        Contact Us <span aria-hidden="true">→</span>
      </Link>
      <button
        type="button"
        className="ssi-nav-toggle"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-controls="ssi-mobile-menu"
        aria-expanded={menuOpen}
        onClick={() => { setMenuOpen((value) => !value); setVisible(true); }}
      >
        {menuOpen ? (
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true"><path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        )}
      </button>
      <div id="ssi-mobile-menu" className="ssi-nav-mobile" hidden={!menuOpen}>
        {links.map((link) => (
          <Link href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>{link.label}<span aria-hidden="true">→</span></Link>
        ))}
        <Link href="/contact" className="ssi-nav-mobile-contact" onClick={() => setMenuOpen(false)}>
          Contact Us <span aria-hidden="true">→</span>
        </Link>
      </div>
    </motion.nav>
  );
}
