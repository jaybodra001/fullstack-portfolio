// src/components/About.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Globe } from "lucide-react";
import { personalInfo, aboutBio, education, languages } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      style={{ padding: "8rem 0" }}
    >
      <div className="container">
        {/* Section header */}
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
            01. about
          </span>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            aboutMe<span style={{ color: "var(--accent)" }}>()</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 0.9fr",
            gap: "4rem",
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* Bio */}
          <div>
            {aboutBio.map((para, i) => (
              <motion.p
                key={i}
                custom={i + 1}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                dangerouslySetInnerHTML={{ __html: para }}
                style={{
                  color: "var(--text-muted)",
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                  marginBottom: "1.4rem",
                }}
              />
            ))}

            {/* Education */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              style={{ marginTop: "2.5rem" }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "1.2rem",
                }}
              >
                Education
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {education.map((edu, i) => (
                  <div
                    key={i}
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-sm)",
                      padding: "1.2rem 1.5rem",
                      display: "flex",
                      gap: "1rem",
                      alignItems: "flex-start",
                    }}
                  >
                    <GraduationCap size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: "2px" }} />
                    <div>
                      <p style={{ fontWeight: 700, marginBottom: "0.2rem" }}>{edu.degree}</p>
                      <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{edu.institution}</p>
                      <p style={{ color: "var(--text-subtle)", fontSize: "0.8rem", marginTop: "0.3rem", fontFamily: "var(--font-mono)" }}>
                        {edu.year} · {edu.cgpa}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Info Card */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "2.5rem",
                position: "sticky",
                top: "7rem",
              }}
            >
              {/* Code icon */}
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "2.5rem",
                  color: "var(--accent)",
                  marginBottom: "2rem",
                  lineHeight: 1,
                }}
              >
                &lt;/&gt;
              </div>

              <InfoRow icon={<MapPin size={16} />} label="Location" value={personalInfo.location} />
              <InfoRow
                icon={<Briefcase size={16} />}
                label="Current Role"
                value={
                  <>
                    Full Stack Developer<br />
                    <span style={{ color: "var(--text-subtle)", fontSize: "0.85rem" }}>ITCode Infotech</span>
                  </>
                }
              />
              <InfoRow
                icon={<GraduationCap size={16} />}
                label="Education"
                value={
                  <>
                    MCA · Charusat University<br />
                    <span style={{ color: "var(--text-subtle)", fontSize: "0.85rem" }}>2023 – 2025</span>
                  </>
                }
              />
              <InfoRow
                icon={<Globe size={16} />}
                label="Languages"
                value={languages.join(", ")}
              />

              {/* Availability badge */}
              <div
                style={{
                  marginTop: "2rem",
                  paddingTop: "2rem",
                  borderTop: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#10b981",
                    boxShadow: "0 0 10px rgba(16,185,129,0.6)",
                    animation: "pulse 2s infinite",
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                  Open to new opportunities
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
        <span style={{ color: "var(--accent)" }}>{icon}</span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--text-subtle)",
          }}
        >
          {label}
        </span>
      </div>
      <p style={{ fontWeight: 600, fontSize: "0.95rem", paddingLeft: "1.6rem", lineHeight: 1.5 }}>{value}</p>
    </div>
  );
}
