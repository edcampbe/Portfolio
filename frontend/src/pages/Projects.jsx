import { useState, useEffect } from "react";
import { projectsApi } from "../services/api";

const FALLBACK = [
  { id: 1, name: "AI Stock Screener",   description: "Fundamental + technical stock screener using P/E, RSI, moving averages, and volume trend analysis.", stack: ["Python", "FastAPI", "PostgreSQL", "React"], status: "In Progress", github: "" },
  { id: 2, name: "Social Betting App",  description: "1v1 and group bets with custom conditions, Venmo/Apple Pay integration, and shareable bet links.", stack: ["React Native", "Spring Boot", "Kafka", "PostgreSQL"], status: "In Progress", github: "" },
  { id: 3, name: "MMO Damage Calc API", description: "Multi-process Python API modeling game damage systems with Technique class hierarchy for Black Desert Online.", stack: ["Python", "FastAPI", "Multiprocessing"], status: "In Progress", github: "" },
  { id: 4, name: "Portfolio Site",      description: "This site. React frontend + Spring Boot microservices on a local K8s cluster via Rancher Desktop and OpenTofu.", stack: ["React", "Spring Boot", "Kubernetes", "OpenTofu", "Traefik"], status: "Live", github: "" },
];

const statusColor = { "Live": "var(--green)", "In Progress": "var(--blue)", "Archived": "var(--text-dim)" };

export default function Projects() {
  const [projects, setProjects] = useState(FALLBACK);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    projectsApi.list().then(setProjects).catch(() => setProjects(FALLBACK)).finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <p className="section-label">// projects</p>
      <h2 className="section-title">Projects</h2>
      {loading && <p className="loading">fetching projects...</p>}
      <div className="grid-2">
        {projects.map(p => (
          <div className="card" key={p.id} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "1rem" }}>{p.name}</p>
              <span style={{ fontSize: "0.68rem", color: statusColor[p.status], border: `1px solid ${statusColor[p.status]}`, padding: "0.15rem 0.45rem", borderRadius: "3px", whiteSpace: "nowrap", marginLeft: "0.5rem" }}>{p.status}</span>
            </div>
            <p style={{ fontSize: "0.82rem", color: "var(--text-dim)", lineHeight: 1.6 }}>{p.description}</p>
            <div style={{ marginTop: "auto" }}>{p.stack.map(t => <span className="tag" key={t}>{t}</span>)}</div>
            {p.github && <a href={p.github} target="_blank" rel="noreferrer" style={{ fontSize: "0.75rem", color: "var(--green)", textDecoration: "none" }}>→ github</a>}
          </div>
        ))}
      </div>
    </section>
  );
}
