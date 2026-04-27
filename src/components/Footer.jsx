// src/components/Footer.jsx
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { personalInfo } from "../data/portfolio";

const socialLinks = [
  { icon: Github, href: personalInfo.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        background: "var(--bg-darker)",
        padding: "4rem 0 2rem",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "start",
            gap: "3rem",
            marginBottom: "3rem",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1.1rem",
                fontWeight: 700,
                marginBottom: "0.8rem",
              }}
            >
              <span style={{ color: "var(--accent)" }}>&lt;</span>
              JayBodra
              <span style={{ color: "var(--accent)" }}>/&gt;</span>
            </div>
            <p style={{ color: "var(--text-subtle)", fontSize: "0.85rem", lineHeight: 1.7, maxWidth: "240px" }}>
              MERN Stack Developer. Building scalable web apps from Surat, India.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--text-subtle)",
                marginBottom: "1rem",
              }}
            >
              Navigation
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.88rem",
                    fontWeight: 500,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social + CTA */}
          <div style={{ textAlign: "right" }}>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--text-subtle)",
                marginBottom: "1rem",
              }}
            >
              Connect
            </p>
            <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end", marginBottom: "1.5rem" }}>
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  title={label}
                  whileHover={{ scale: 1.15, color: "var(--accent)" }}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-muted)",
                    transition: "color 0.2s ease",
                  }}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
            <motion.a
              href={personalInfo.resume}
              target="_blank"
              rel="noreferrer"
              whileHover={{ boxShadow: "0 0 20px var(--accent-glow)" }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.6rem 1.4rem",
                background: "var(--accent)",
                color: "var(--bg-main)",
                borderRadius: "8px",
                fontSize: "0.85rem",
                fontWeight: 700,
              }}
            >
              Download Resume
            </motion.a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "2rem",
            borderTop: "1px solid var(--border)",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p style={{ color: "var(--text-subtle)", fontSize: "0.82rem", fontFamily: "var(--font-mono)" }}>
            Designed & built by <span style={{ color: "var(--text-main)", fontWeight: 600 }}>Jay Bodra</span> © 2026
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3, boxShadow: "0 0 16px var(--accent-glow)" }}
            whileTap={{ scale: 0.95 }}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              background: "var(--accent)",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--bg-main)",
            }}
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            text-align: left !important;
          }
          .footer-grid > *:last-child {
            text-align: left !important;
          }
          .footer-grid > *:last-child > div {
            justify-content: flex-start !important;
          }
        }
      `}</style>
    </footer>
  );
}
