// src/components/Skills.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Monitor, Server, Database, Cloud, Wrench, Smartphone } from "lucide-react";
import { skills } from "../data/portfolio";

const iconMap = { Monitor, Server, Database, Cloud, Wrench, Smartphone };

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      style={{ padding: "8rem 0" }}
    >
      <div className="container">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ marginBottom: "4rem" }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--accent)",
              fontSize: "0.85rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "0.5rem",
            }}
          >
            03. skills
          </span>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            skills<span style={{ color: "var(--accent)" }}>()</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {skills.map((skillGroup, i) => {
            const IconComp = iconMap[skillGroup.icon] || Monitor;
            return (
              <motion.div
                key={skillGroup.category}
                custom={i + 1}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                whileHover={{
                  y: -6,
                  borderColor: "rgba(242,224,0,0.3)",
                  transition: { duration: 0.25 },
                }}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-sm)",
                  padding: "2rem",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "default",
                }}
              >
                {/* Corner accent */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 0,
                    height: 0,
                    borderStyle: "solid",
                    borderWidth: "0 36px 36px 0",
                    borderColor: `transparent rgba(242,224,0,0.15) transparent transparent`,
                  }}
                />

                <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "1.5rem" }}>
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      background: "var(--accent-dim)",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <IconComp size={18} color="var(--accent)" />
                  </div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, letterSpacing: "0.01em" }}>
                    {skillGroup.category}
                  </h3>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {skillGroup.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{
                        background: "rgba(242,224,0,0.12)",
                        borderColor: "rgba(242,224,0,0.35)",
                        color: "var(--text-main)",
                      }}
                      transition={{ duration: 0.15 }}
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        padding: "0.35rem 0.75rem",
                        borderRadius: "6px",
                        fontSize: "0.8rem",
                        fontWeight: 500,
                        color: "var(--text-muted)",
                        cursor: "default",
                      }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
