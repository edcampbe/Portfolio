export default function Nav({ page, setPage }) {
  const links = [
    { id: "about",    label: "about()" },
    { id: "resume",   label: "resume()" },
    { id: "projects", label: "projects()" },
    { id: "skills",   label: "skills()" },
  ];
  return (
    <nav>
      {links.map(l => (
        <button key={l.id}
          className={`nav-btn ${page === l.id ? "active" : ""}`}
          onClick={() => setPage(l.id)}>
          {l.label}
        </button>
      ))}
    </nav>
  );
}
