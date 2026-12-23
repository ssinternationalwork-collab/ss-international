import Link from "next/link";

const products = [
  { label: "Architectural Profiles", href: "/products/architectural-profiles" },
  { label: "Automotive Profiles", href: "/products/automotive-profiles" },
  { label: "Railway Profiles", href: "/products/railway-profiles" },
  { label: "Silicone Rubber Profiles", href: "/products/silicone-rubber-profiles" },
  { label: "Sponge Rubber Profiles", href: "/products/sponge-rubber-profiles" },
  { label: "Co-Extruded Profiles", href: "/products/co-extruded-profiles" },
];
const industries = [
  { label: "Automotive", href: "/industries/automotive" },
  { label: "Railways", href: "/industries/railways" },
  { label: "Architecture", href: "/industries/architecture" },
  { label: "Shipping", href: "/industries/shipping" },
  { label: "Power Distribution", href: "/industries/power-distribution" },
  { label: "Infrastructure", href: "/industries/infrastructure" },
];
const company = [
  { label: "Contact Us", href: "/contact" },
  { label: "All Products", href: "/products" },
  { label: "All Industries", href: "/industries" },
  { label: "Customer Registration", href: "/customer-registration" },
  { label: "Company Profile", href: "/company-profile" },
];

export default function Footer() {
  return (
    <footer className="ssi-footer" style={{ background: "#E7ECF5", fontFamily: "var(--font-inter)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 72px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 42, marginBottom: 56 }}>
          <div style={{ minWidth: 0 }}>
            <Link href="/" aria-label="SS International home">
              <img src="/logo_ssi_full.png" alt="SS International" style={{ width: "auto", height: 86, maxWidth: "100%", display: "block", marginBottom: 18 }} />
            </Link>
            <p style={{ color: "#555", lineHeight: 1.75, fontSize: 14, margin: "0 0 22px" }}>
              SS International manufactures engineered rubber sealing profiles for automotive, railways, architecture and other industrial applications.
            </p>
            <a href="mailto:info@ssinternationalpolymers.com" style={{ display: "block", color: "#1B5FB5", fontSize: 13, overflowWrap: "anywhere", marginBottom: 12 }}>
              info@ssinternationalpolymers.com
            </a>
            <a href="tel:+919599399493" style={{ display: "block", color: "#555", fontSize: 14, textDecoration: "none", marginBottom: 18 }}>
              +91 95993 99493
            </a>
            <a href="https://www.linkedin.com/company/ssinternationalindustries/" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#141414", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3, fontSize: 13 }}>
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
          {[
            { title: "Products", links: products },
            { title: "Industries", links: industries },
            { title: "Company", links: company },
          ].map((group) => (
            <div key={group.title} style={{ minWidth: 0 }}>
              <h3 style={{ color: "#141414", fontFamily: "var(--font-barlow)", fontSize: 13, letterSpacing: 2, fontWeight: 800, textTransform: "uppercase", margin: "0 0 20px" }}>{group.title}</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 13 }}>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} style={{ fontSize: 14, lineHeight: 1.5, color: "#555", textDecoration: "none", overflowWrap: "anywhere" }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, padding: "24px 0 0", borderTop: "1px solid rgba(20,20,20,0.12)" }}>
          <span style={{ fontSize: 12, color: "#666" }}>© {new Date().getFullYear()} SS International Industries LLP. All rights reserved.</span>
          <Link href="/contact" style={{ color: "#141414", fontSize: 13, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 4 }}>Enquire with SSI →</Link>
        </div>
      </div>
    </footer>
  );
}
