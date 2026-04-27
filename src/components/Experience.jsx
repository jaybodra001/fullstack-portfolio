// src/components/Experience.jsx
import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { experience } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Experience() {
  const ref = useRef(null);
  const lineRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!lineRef.current) return;
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top 80%",
          end: "bottom 60%",
          scrub: true,
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="experience"
      ref={ref}
      style={{ padding: "8rem 0", background: "var(--bg-darker)" }}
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
            02. experience
          </span>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            workHistory<span style={{ color: "var(--accent)" }}>()</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "24px",
              top: 0,
              bottom: 0,
              width: "1px",
              background: "var(--border)",
            }}
          >
            <div
              ref={lineRef}
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(to bottom, var(--accent), transparent)",
                transformOrigin: "top",
              }}
            />
          </div>

          <div style={{ paddingLeft: "4rem", display: "flex", flexDirection: "column", gap: "3rem" }}>
            {experience.map((job, i) => (
              <motion.div
                key={i}
                custom={i + 1}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                style={{ position: "relative" }}
              >
                {/* Timeline dot */}
                <div
                  style={{
                    position: "absolute",
                    left: "-3.55rem",
                    top: "1.4rem",
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    boxShadow: "0 0 12px var(--accent-glow)",
                    border: "2px solid var(--bg-darker)",
                  }}
                />

                <div
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-lg)",
                    padding: "2rem 2.5rem",
                    transition: "border-color 0.3s ease",
                  }}
                  className="exp-card"
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "0.5rem",
                      marginBottom: "1.5rem",
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "0.3rem" }}>
                        {job.role}
                      </h3>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <Briefcase size={14} color="var(--accent)" />
                        <span style={{ color: "var(--accent)", fontWeight: 700, fontSize: "0.9rem" }}>
                          {job.company}
                        </span>
                        <span
                          style={{
                            background: "var(--accent-dim)",
                            color: "var(--accent)",
                            padding: "0.15rem 0.6rem",
                            borderRadius: "99px",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                          }}
                        >
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.8rem",
                        color: "var(--text-subtle)",
                        background: "rgba(255,255,255,0.04)",
                        padding: "0.3rem 0.8rem",
                        borderRadius: "6px",
                        border: "1px solid var(--border)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {job.period}
                    </span>
                  </div>

                  <ul style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                    {job.points.map((point, j) => (
                      <li
                        key={j}
                        style={{
                          display: "flex",
                          gap: "0.7rem",
                          alignItems: "flex-start",
                          color: "var(--text-muted)",
                          fontSize: "0.95rem",
                          lineHeight: 1.6,
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          color="var(--accent)"
                          style={{ flexShrink: 0, marginTop: "3px" }}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .exp-card:hover { border-color: var(--border-hover) !important; }
        @media (max-width: 600px) {
          .exp-card { padding: 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
