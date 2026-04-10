import { useState, useEffect } from "react";
import { authApi, projectsApi, contactApi } from "../services/api";

function Login({ onLogin }) {
  const [creds, setCreds]     = useState({ username: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setError("");
    try {
      const { token } = await authApi.login(creds);
      localStorage.setItem("admin_token", token);
      onLogin(token);
    } catch { setError("Invalid credentials"); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}>
      <div className="card" style={{ width: 360 }}>
        <p className="section-label" style={{ marginBottom: "1.5rem" }}>// admin_login</p>
        {["username", "password"].map(f => (
          <div className="form-group" key={f}>
            <label className="form-label">{f.toUpperCase()}</label>
            <input className="form-input" type={f === "password" ? "password" : "text"}
              value={creds[f]} onChange={e => setCreds(p => ({ ...p, [f]: e.target.value }))}
              onKeyDown={e => e.key === "Enter" && submit()} />
          </div>
        ))}
        {error && <p style={{ color: "#ff4d4d", fontSize: "0.8rem", marginBottom: "1rem" }}>{error}</p>}
        <button className="btn" onClick={submit} disabled={loading} style={{ width: "100%" }}>
          {loading ? "authenticating..." : "login()"}
        </button>
      </div>
    </div>
  );
}

function ProjectsManager({ token }) {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", stack: "", status: "In Progress", github: "" });

  useEffect(() => { projectsApi.list().then(setProjects).catch(() => {}); }, []);

  const add = async () => {
    const p = await projectsApi.create({ ...form, stack: form.stack.split(",").map(s => s.trim()) }, token);
    setProjects(prev => [...prev, p]);
    setForm({ name: "", description: "", stack: "", status: "In Progress", github: "" });
  };

  const remove = async (id) => {
    await projectsApi.delete(id, token);
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div>
      <p className="section-label" style={{ marginBottom: "1.5rem" }}>// manage_projects</p>
      <div className="card" style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "0.8rem", color: "var(--text-dim)", marginBottom: "1rem" }}>Add Project</p>
        {["name", "description", "github"].map(f => (
          <div className="form-group" key={f}>
            <label className="form-label">{f.toUpperCase()}</label>
            <input className="form-input" value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))} />
          </div>
        ))}
        <div className="form-group">
          <label className="form-label">STACK (comma separated)</label>
          <input className="form-input" value={form.stack} onChange={e => setForm(p => ({ ...p, stack: e.target.value }))} />
        </div>
        <div className="form-group">
          <label className="form-label">STATUS</label>
          <select className="form-input" value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
            <option>In Progress</option><option>Live</option><option>Archived</option>
          </select>
        </div>
        <button className="btn" onClick={add}>add_project()</button>
      </div>
      {projects.map(p => (
        <div className="card" key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
          <div>
            <p style={{ fontWeight: 700 }}>{p.name}</p>
            <p style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>{p.status}</p>
          </div>
          <button className="btn btn-ghost" style={{ fontSize: "0.72rem", padding: "0.35rem 0.75rem" }} onClick={() => remove(p.id)}>delete()</button>
        </div>
      ))}
    </div>
  );
}

function ContactSubmissions() {
  const [subs, setSubs] = useState([]);
  useEffect(() => { contactApi.listSubmissions().then(setSubs).catch(() => {}); }, []);
  return (
    <div>
      <p className="section-label" style={{ marginBottom: "1.5rem" }}>// contact_submissions</p>
      {subs.length === 0 && <p style={{ color: "var(--text-dim)", fontSize: "0.85rem" }}>No submissions yet.</p>}
      {subs.map((s, i) => (
        <div className="card" key={i} style={{ marginBottom: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
            <p style={{ fontWeight: 700 }}>{s.name} <span className="dim">—</span> <span className="green">{s.email}</span></p>
            <p style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>{new Date(s.createdAt).toLocaleDateString()}</p>
          </div>
          <p style={{ fontSize: "0.82rem", color: "var(--text-dim)" }}>{s.message}</p>
        </div>
      ))}
    </div>
  );
}

export default function Admin() {
  const [token, setToken]   = useState(localStorage.getItem("admin_token"));
  const [section, setSection] = useState("projects");

  if (!token) return <Login onLogin={setToken} />;

  const logout = () => { localStorage.removeItem("admin_token"); setToken(null); };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <p style={{ fontSize: "0.7rem", color: "var(--green)", letterSpacing: "0.15em", marginBottom: "1.5rem" }}>// ADMIN</p>
        {[{ id: "projects", label: "projects()" }, { id: "contact", label: "contacts()" }].map(s => (
          <button key={s.id} className={`admin-nav-btn ${section === s.id ? "active" : ""}`} onClick={() => setSection(s.id)}>{s.label}</button>
        ))}
        <button className="admin-nav-btn" onClick={logout} style={{ marginTop: "2rem", color: "#ff4d4d" }}>logout()</button>
      </aside>
      <div className="admin-content">
        {section === "projects" && <ProjectsManager token={token} />}
        {section === "contact"  && <ContactSubmissions />}
      </div>
    </div>
  );
}
