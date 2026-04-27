// src/components/Projects.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import { projects } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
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
            04. projects
          </span>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            projects<span style={{ color: "var(--accent)" }}>()</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
          }}
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, inView }) {
  const isLive = project.status === "live";

  return (
    <motion.div
      custom={index + 1}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: (i) => ({
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
        }),
      }}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      whileHover={{ y: -8, borderColor: "rgba(255,255,255,0.1)" }}
      transition={{ duration: 0.25 }}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow on hover */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: isLive
            ? "linear-gradient(90deg, transparent, rgba(16,185,129,0.4), transparent)"
            : "linear-gradient(90deg, transparent, rgba(242,224,0,0.2), transparent)",
        }}
      />

      {/* Status badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "1.5rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: isLive ? "#10b981" : "var(--text-subtle)",
              boxShadow: isLive ? "0 0 8px rgba(16,185,129,0.5)" : "none",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: "0.78rem",
              color: isLive ? "#10b981" : "var(--text-subtle)",
              fontWeight: 600,
              fontFamily: "var(--font-mono)",
            }}
          >
            {isLive ? "Live" : "Source Code"}
          </span>
        </div>
        <span
          style={{
            fontSize: "0.75rem",
            color: "var(--text-subtle)",
            background: "rgba(255,255,255,0.04)",
            padding: "0.2rem 0.6rem",
            borderRadius: "6px",
            border: "1px solid var(--border)",
          }}
        >
          {project.type}
        </span>
      </div>

      <h3
        style={{
          fontSize: "1.35rem",
          fontWeight: 800,
          marginBottom: "0.8rem",
          letterSpacing: "-0.01em",
        }}
      >
        {project.title}
      </h3>

      <p
        style={{
          color: "var(--text-muted)",
          fontSize: "0.9rem",
          lineHeight: 1.7,
          marginBottom: "1.5rem",
          flexGrow: 1,
        }}
      >
        {project.description}
      </p>

      {/* Role badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          marginBottom: "1.5rem",
        }}
      >
        <Code2 size={13} color="var(--accent)" />
        <span
          style={{
            fontSize: "0.78rem",
            color: "var(--accent)",
            fontWeight: 600,
            fontFamily: "var(--font-mono)",
          }}
        >
          {project.role}
        </span>
      </div>

      {/* Tech tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "2rem" }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
              padding: "0.25rem 0.65rem",
              borderRadius: "99px",
              fontSize: "0.75rem",
              fontWeight: 500,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Link */}
      {project.live ? (
        <motion.a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          whileHover={{ gap: "0.8rem" }}
          style={{
            color: "var(--accent)",
            fontWeight: 700,
            fontSize: "0.9rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            marginTop: "auto",
            fontFamily: "var(--font-mono)",
          }}
        >
          View Live <ExternalLink size={14} />
        </motion.a>
      ) : (
        <span
          style={{
            color: "var(--text-subtle)",
            fontSize: "0.85rem",
            fontFamily: "var(--font-mono)",
            marginTop: "auto",
          }}
        >
          Private / Internal
        </span>
      )}
    </motion.div>
  );
}
