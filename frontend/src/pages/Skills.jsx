import { useState, useEffect } from "react";
import { skillsApi } from "../services/api";

const FALLBACK = [
  { id: 1,  category: "Languages",      name: "Java",              level: 90 },
  { id: 2,  category: "Languages",      name: "Python",            level: 85 },
  { id: 3,  category: "Languages",      name: "TypeScript",        level: 75 },
  { id: 4,  category: "Languages",      name: "C# / .NET",         level: 80 },
  { id: 5,  category: "Backend",        name: "Spring Boot",       level: 90 },
  { id: 6,  category: "Backend",        name: "FastAPI",           level: 80 },
  { id: 7,  category: "Backend",        name: "REST APIs",         level: 92 },
  { id: 8,  category: "Frontend",       name: "React",             level: 78 },
  { id: 9,  category: "Cloud & DevOps", name: "AWS",               level: 70 },
  { id: 10, category: "Cloud & DevOps", name: "Kubernetes",        level: 65 },
  { id: 11, category: "Cloud & DevOps", name: "OpenTofu",          level: 60 },
  { id: 12, category: "Databases",      name: "PostgreSQL",        level: 85 },
  { id: 13, category: "Databases",      name: "Redis",             level: 70 },
  { id: 14, category: "Databases",      name: "MSSQL",             level: 80 },
];

export default function Skills() {
  const [skills, setSkills]     = useState(FALLBACK);
  const [loading, setLoading]   = useState(true);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    skillsApi.list().then(setSkills).catch(() => setSkills(FALLBACK)).finally(() => setLoading(false));
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  const categories = [...new Set(skills.map(s => s.category))];

  return (
    <section>
      <p className="section-label">// skills</p>
      <h2 className="section-title">Skills</h2>
      {loading && <p className="loading">fetching skills...</p>}
      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {categories.map(cat => (
          <div key={cat}>
            <p style={{ fontSize: "0.72rem", color: "var(--green)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>{cat}</p>
            <div className="grid-2">
              {skills.filter(s => s.category === cat).map(s => (
                <div key={s.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                    <span style={{ fontSize: "0.82rem" }}>{s.name}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>{s.level}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div className="skill-bar-fill" style={{ width: animated ? `${s.level}%` : "0%" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
