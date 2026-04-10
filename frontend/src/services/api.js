const BASE = "/api";

const get = async (path) => {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};

const post = async (path, body, token) => {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { method: "POST", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};

const put = async (path, body, token) => {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { method: "PUT", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};

const del = async (path, token) => {
  const res = await fetch(`${BASE}${path}`, { method: "DELETE", headers: { "Authorization": `Bearer ${token}` } });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};

export const resumeApi   = {
  get:    ()           => get("/resume/"),
  update: (d, t)       => put("/resume/", d, t),
};
export const projectsApi = {
  list:   ()           => get("/projects/"),
  create: (d, t)       => post("/projects/", d, t),
  update: (id, d, t)   => put(`/projects/${id}`, d, t),
  delete: (id, t)      => del(`/projects/${id}`, t),
};
export const skillsApi   = {
  list:   ()           => get("/skills/"),
  create: (d, t)       => post("/skills/", d, t),
  update: (id, d, t)   => put(`/skills/${id}`, d, t),
  delete: (id, t)      => del(`/skills/${id}`, t),
};
export const contactApi  = {
  send:            (d) => post("/contact/", d),
  listSubmissions: ()  => get("/contact/submissions"),
};
export const authApi     = {
  login:  (c) => post("/auth/login", c),
  verify: ()  => get("/auth/verify"),
};
