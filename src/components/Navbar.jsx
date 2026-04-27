// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { personalInfo } from "../data/portfolio";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const { scrollY } = useScroll();

  useEffect(() => {
    let lastY = 0;
    const unsubscribe = scrollY.on("change", (y) => {
      setAtTop(y < 20);
      setHidden(y > lastY && y > 80);
      lastY = y;
    });
    return unsubscribe;
  }, [scrollY]);

  const handleNavClick = (href) => {
    setIsOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 100,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        background: atTop ? "transparent" : "rgba(10,10,10,0.9)",
        borderBottom: atTop ? "1px solid transparent" : "1px solid rgba(255,255,255,0.05)",
        transition: "background 0.4s ease, border-color 0.4s ease",
      }}
    >
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.2rem 2rem" }}>
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "var(--text-main)",
            letterSpacing: "0.05em",
          }}
        >
          <span style={{ color: "var(--accent)" }}>&lt;</span>
          JayBodra
          <span style={{ color: "var(--accent)" }}>/&gt;</span>
        </motion.a>

        {/* Desktop Nav */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}
          className="desktop-nav"
        >
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                color: "var(--text-muted)",
                position: "relative",
                letterSpacing: "0.03em",
              }}
              whileHover={{ color: "var(--text-main)" }}
              transition={{ duration: 0.2 }}
            >
              {link.label}
              <motion.span
                style={{
                  position: "absolute",
                  bottom: "-4px",
                  left: 0,
                  height: "1px",
                  background: "var(--accent)",
                  width: 0,
                }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.2 }}
              />
            </motion.a>
          ))}

          <motion.a
            href={personalInfo.resume}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04, boxShadow: "0 0 20px var(--accent-glow)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.55rem 1.2rem",
              background: "var(--accent)",
              color: "var(--bg-main)",
              borderRadius: "8px",
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.02em",
            }}
          >
            <Download size={14} />
            Resume
          </motion.a>
        </motion.div>

        {/* Mobile Burger */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-main)",
            display: "none",
          }}
          className="mobile-burger"
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: "rgba(10,10,10,0.98)",
              borderTop: "1px solid var(--border)",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-muted)" }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.6rem 1.2rem",
                  background: "var(--accent)",
                  color: "var(--bg-main)",
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  width: "fit-content",
                }}
              >
                <Download size={14} />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-burger { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
}
