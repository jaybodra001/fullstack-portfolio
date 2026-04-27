// src/components/Hero.jsx
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolio";

const socialLinks = [
  { icon: Github, href: personalInfo.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

export default function Hero() {
  const glowRef = useRef(null);
  const statsRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // GSAP floating glow animation
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        y: -30,
        x: 15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(glowRef.current, {
        scale: 1.1,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });
    }

    // GSAP counter animation for stats
    const statsEls = statsRef.current?.querySelectorAll(".stat-value");
    if (statsEls) {
      statsEls.forEach((el) => {
        const target = el.getAttribute("data-target");
        const isDecimal = target.includes(".");
        const numericVal = parseFloat(target);
        const suffix = target.replace(/[0-9.]/g, "");
        const obj = { val: 0 };
        gsap.to(obj, {
          val: numericVal,
          duration: 2,
          delay: 1,
          ease: "power2.out",
          onUpdate() {
            el.textContent = isDecimal
              ? obj.val.toFixed(2) + suffix
              : Math.floor(obj.val) + suffix;
          },
        });
      });
    }
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      id="home"
      ref={containerRef}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "7rem",
        paddingBottom: "4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow blob */}
      <div
        ref={glowRef}
        style={{
          position: "absolute",
          top: "15%",
          right: "-5%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(242,224,0,0.06) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Grid lines decoration */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ width: "100%", position: "relative" }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ maxWidth: "820px" }}
        >
          {/* Code tag */}
          <motion.div variants={itemVariants}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
                color: "var(--accent)",
                letterSpacing: "0.08em",
                display: "block",
                marginBottom: "1.2rem",
              }}
            >
              &lt; Jay Bodra /&gt;
            </span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            variants={itemVariants}
            style={{
              fontFamily: "var(--font-main)",
              fontSize: "clamp(3rem, 8vw, 6.5rem)",
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              marginBottom: "1.5rem",
            }}
          >
            MERN Stack
            <br />
            <span style={{ color: "var(--accent)" }}>Developer</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            style={{
              fontSize: "clamp(1rem, 2vw, 1.15rem)",
              color: "var(--text-muted)",
              maxWidth: "560px",
              marginBottom: "3rem",
              lineHeight: 1.7,
            }}
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "4rem" }}
          >
            <motion.a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.querySelector("#projects").scrollIntoView({ behavior: "smooth" }); }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 30px var(--accent-glow)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "0.85rem 2.2rem",
                background: "var(--accent)",
                color: "var(--bg-main)",
                borderRadius: "10px",
                fontWeight: 700,
                fontSize: "0.95rem",
                letterSpacing: "0.02em",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              View Projects
              <ArrowDown size={16} />
            </motion.a>

            <motion.a
              href="#about"
              onClick={(e) => { e.preventDefault(); document.querySelector("#about").scrollIntoView({ behavior: "smooth" }); }}
              whileHover={{ borderColor: "var(--accent)", color: "var(--accent)" }}
              style={{
                padding: "0.85rem 2.2rem",
                border: "1.5px solid rgba(255,255,255,0.15)",
                color: "var(--text-muted)",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "0.95rem",
                letterSpacing: "0.02em",
                transition: "all 0.25s ease",
              }}
            >
              About Me
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            ref={statsRef}
            variants={itemVariants}
            style={{
              display: "flex",
              gap: "3rem",
              flexWrap: "wrap",
              paddingTop: "3rem",
              borderTop: "1px solid var(--border)",
            }}
          >
            {personalInfo.stats.map((stat) => (
              <div key={stat.label}>
                <div
                  className="stat-value"
                  data-target={stat.value}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    fontWeight: 700,
                    color: "var(--accent)",
                    lineHeight: 1,
                    marginBottom: "0.4rem",
                  }}
                >
                  0
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.04em" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Social Icons — right side */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
          className="hero-socials"
        >
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              title={label}
              whileHover={{ color: "var(--accent)", scale: 1.2 }}
              style={{
                color: "var(--text-subtle)",
                display: "flex",
                transition: "color 0.2s ease",
              }}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-socials { display: none !important; }
        }
      `}</style>
    </section>
  );
}
