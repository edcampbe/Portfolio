import { useState, useEffect } from "react";
import { resumeApi } from "../services/api";

const FALLBACK = {
  experience: [
    { id: 1, company: "Booz Allen Hamilton", role: "Software Engineer II", period: "2024 — Present", location: "Syracuse, NY (Remote)",
      bullets: ["Contracted through Teksystems on federal software delivery projects", "Driving cloud-native adoption and AWS architecture design", "Pursuing Principal Engineer track on 2-3 year timeline"] },
    { id: 2, company: "ASG Inc.", role: "Software Engineer", period: "2018 — 2024", location: "Syracuse, NY",
      bullets: ["Built three major production systems from scratch over six years", "Full stack delivery across Java, .NET, and React", "Led greenfield projects end-to-end from architecture to deployment"] },
  ],
  education: [
    { id: 1, institution: "Utica University", degree: "B.S. Computer Science", year: "December 2016" },
  ],
  certifications: [
    { id: 1, name: "CompTIA Security+",               status: "Completed" },
    { id: 2, name: "AWS Cloud Practitioner",           status: "Completed" },
    { id: 3, name: "AZ-900 Azure Fundamentals",        status: "In Progress" },
    { id: 4, name: "AWS Developer Associate",          status: "Planned" },
    { id: 5, name: "AWS Solutions Architect Associate",status: "Planned" },
    { id: 6, name: "CKAD",                            status: "Planned" },
  ],
};

const statusColor = { "Completed": "var(--green)", "In Progress": "var(--blue)", "Planned": "var(--text-dim)" };

export default function Resume() {
  const [data, setData]       = useState(FALLBACK);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resumeApi.get().then(setData).catch(() => setData(FALLBACK)).finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <p className="section-label">// resume</p>
      <h2 className="section-title">Experience</h2>
      {loading && <p className="loading">fetching resume data...</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "3rem" }}>
        {data.experience.map(exp => (
          <div className="card" key={exp.id}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <div>
                <p style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "1.1rem" }}>{exp.role}</p>
                <p style={{ color: "var(--green)", fontSize: "0.85rem", marginTop: "0.1rem" }}>{exp.company}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: "0.78rem", color: "var(--text-dim)" }}>{exp.period}</p>
                <p style={{ fontSize: "0.78rem", color: "var(--text-dim)" }}>{exp.location}</p>
              </div>
            </div>
            <ul style={{ paddingLeft: "1rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              {exp.bullets.map((b, i) => (
                <li key={i} style={{ fontSize: "0.85rem", color: "var(--text-dim)", lineHeight: 1.6 }}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="section-label">// education</p>
      <h2 className="section-title" style={{ fontSize: "1.75rem" }}>Education</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "3rem" }}>
        {data.education.map(edu => (
          <div className="card" key={edu.id} style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
            <div>
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: 700 }}>{edu.institution}</p>
              <p style={{ color: "var(--blue)", fontSize: "0.85rem", marginTop: "0.2rem" }}>{edu.degree}</p>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-dim)", alignSelf: "center" }}>{edu.year}</p>
          </div>
        ))}
      </div>

      <p className="section-label">// certifications</p>
      <h2 className="section-title" style={{ fontSize: "1.75rem" }}>Certs</h2>
      <div className="grid-2">
        {data.certifications.map(cert => (
          <div className="card" key={cert.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ fontSize: "0.85rem" }}>{cert.name}</p>
            <span style={{ fontSize: "0.7rem", color: statusColor[cert.status], border: `1px solid ${statusColor[cert.status]}`, padding: "0.2rem 0.5rem", borderRadius: "3px", whiteSpace: "nowrap" }}>
              {cert.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
