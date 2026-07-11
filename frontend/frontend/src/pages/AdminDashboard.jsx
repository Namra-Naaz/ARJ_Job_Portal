import { useState, useEffect } from "react";

export default function AdminDashboard({ API, user, navigate, logout }) {
  const [tab, setTab] = useState("jobs");
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [form, setForm] = useState({ title: "", company: "", location: "", category: "", jobType: "Full-Time", salary: "", description: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => { fetchJobs(); }, []);

  const fetchJobs = () =>
    fetch(`${API}/jobs`).then(r => r.json()).then(setJobs);

  const fetchApplications = (jobId) => {
    if (applications[jobId]) return;
    fetch(`${API}/applications/job/${jobId}`)
      .then(r => r.json())
      .then(data => setApplications(prev => ({ ...prev, [jobId]: data })));
  };

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const saveJob = async () => {
    const url = editJob ? `${API}/jobs/${editJob.id}` : `${API}/jobs`;
    const method = editJob ? "PUT" : "POST";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (res.ok) { fetchJobs(); setShowForm(false); setEditJob(null); setForm({ title: "", company: "", location: "", category: "", jobType: "Full-Time", salary: "", description: "" }); setMsg("Job saved!"); setTimeout(() => setMsg(""), 3000); }
  };

  const deleteJob = async (id) => {
    if (!confirm("Delete this job?")) return;
    await fetch(`${API}/jobs/${id}`, { method: "DELETE" });
    fetchJobs();
  };

  const toggleJob = async (id) => {
    await fetch(`${API}/jobs/${id}/toggle`, { method: "PATCH" });
    fetchJobs();
  };

  const updateAppStatus = async (id, status, jobId) => {
    await fetch(`${API}/applications/${id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    setApplications(prev => ({ ...prev, [jobId]: prev[jobId].map(a => a.id === id ? { ...a, status } : a) }));
  };

  const openEdit = (job) => {
    setEditJob(job);
    setForm({ title: job.title, company: job.company, location: job.location, category: job.category, jobType: job.jobType, salary: job.salary, description: job.description });
    setShowForm(true);
  };

  const statusColor = { APPLIED: ["#e3f2fd", "#1565c0"], REVIEWED: ["#fff8e1", "#f57f17"], ACCEPTED: ["#e8f5e9", "#2e7d32"], REJECTED: ["#ffebee", "#c62828"] };

  return (
    <div style={styles.root}>
      <nav style={styles.nav}>
        <div style={styles.brand}>◈ <span>ARJ Jobs</span> <span style={styles.adminBadge}>Admin</span></div>
        <div style={styles.navRight}>
          <span style={styles.userName}>{user?.name}</span>
          <button style={styles.logoutBtn} onClick={logout}>Logout</button>
        </div>
      </nav>

      <div style={styles.body}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.pageTitle}>Dashboard</h1>
            <p style={styles.pageSub}>Manage jobs and applications</p>
          </div>
          <div style={styles.statsRow}>
            {[["Total Jobs", jobs.length], ["Active", jobs.filter(j => j.active).length], ["Inactive", jobs.filter(j => !j.active).length]].map(([l, v]) => (
              <div key={l} style={styles.statCard}>
                <span style={styles.statVal}>{v}</span>
                <span style={styles.statLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {msg && <div style={styles.successMsg}>{msg}</div>}

        <div style={styles.tabs}>
          {["jobs", "applications"].map(t => (
            <button key={t} style={{ ...styles.tab, ...(tab === t ? styles.tabActive : {}) }}
              onClick={() => setTab(t)}>
              {t === "jobs" ? "Job Listings" : "Applications"}
            </button>
          ))}
          {tab === "jobs" && (
            <button style={styles.addBtn} onClick={() => { setShowForm(!showForm); setEditJob(null); setForm({ title: "", company: "", location: "", category: "", jobType: "Full-Time", salary: "", description: "" }); }}>
              + Post Job
            </button>
          )}
        </div>

        {showForm && (
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>{editJob ? "Edit Job" : "Post New Job"}</h3>
            <div style={styles.formGrid}>
              {[["title", "Job Title *"], ["company", "Company *"], ["location", "Location"], ["category", "Category"], ["salary", "Salary"]].map(([n, p]) => (
                <div key={n}>
                  <label style={styles.label}>{p}</label>
                  <input style={styles.input} name={n} value={form[n]} placeholder={p} onChange={handle} />
                </div>
              ))}
              <div>
                <label style={styles.label}>Job Type</label>
                <select style={styles.input} name="jobType" value={form.jobType} onChange={handle}>
                  {["Full-Time", "Part-Time", "Remote", "Contract", "Internship"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <label style={styles.label}>Description</label>
            <textarea style={{ ...styles.input, minHeight: "90px", resize: "vertical" }} name="description" value={form.description} placeholder="Job description..." onChange={handle} />
            <div style={styles.formActions}>
              <button style={styles.cancelBtn} onClick={() => { setShowForm(false); setEditJob(null); }}>Cancel</button>
              <button style={styles.saveBtn} onClick={saveJob}>{editJob ? "Update Job" : "Post Job"}</button>
            </div>
          </div>
        )}

        {tab === "jobs" && (
          <div style={styles.table}>
            <div style={styles.tableHeader}>
              <span style={{ flex: 2 }}>Job</span>
              <span style={{ flex: 1 }}>Category</span>
              <span style={{ flex: 1 }}>Type</span>
              <span style={{ flex: 1 }}>Status</span>
              <span style={{ flex: 1.5 }}>Actions</span>
            </div>
            {jobs.length === 0 ? <div style={styles.empty}>No jobs posted yet.</div> :
              jobs.map(job => (
                <div key={job.id} style={styles.tableRow}>
                  <div style={{ flex: 2 }}>
                    <div style={styles.jobName}>{job.title}</div>
                    <div style={styles.jobCompany}>{job.company} · {job.location}</div>
                  </div>
                  <span style={{ flex: 1, fontSize: "13px", color: "#666" }}>{job.category || "—"}</span>
                  <span style={{ flex: 1, fontSize: "13px", color: "#666" }}>{job.jobType}</span>
                  <span style={{ flex: 1 }}>
                    <span style={{ ...styles.statusBadge, background: job.active ? "#e8f5e9" : "#f4f4f4", color: job.active ? "#2e7d32" : "#888" }}>
                      {job.active ? "Active" : "Inactive"}
                    </span>
                  </span>
                  <div style={{ flex: 1.5, display: "flex", gap: "6px" }}>
                    <button style={styles.actionBtn} onClick={() => openEdit(job)}>Edit</button>
                    <button style={styles.actionBtn} onClick={() => toggleJob(job.id)}>{job.active ? "Disable" : "Enable"}</button>
                    <button style={{ ...styles.actionBtn, color: "#c62828", borderColor: "#ffcdd2" }} onClick={() => deleteJob(job.id)}>Del</button>
                  </div>
                </div>
              ))}
          </div>
        )}

        {tab === "applications" && (
          <div>
            {jobs.map(job => (
              <div key={job.id} style={styles.appSection}>
                <div style={styles.appJobHeader} onClick={() => fetchApplications(job.id)}>
                  <span style={styles.appJobTitle}>{job.title} — {job.company}</span>
                  <span style={styles.expand}>View applicants ▾</span>
                </div>
                {applications[job.id] && (
                  applications[job.id].length === 0 ? <p style={styles.noApps}>No applications yet.</p> :
                  applications[job.id].map(app => (
                    <div key={app.id} style={styles.appRow}>
                      <div style={styles.appAvatar}>{app.user?.name?.[0] || "?"}</div>
                      <div style={{ flex: 1 }}>
                        <div style={styles.appName}>{app.user?.name}</div>
                        <div style={styles.appEmail}>{app.user?.email}</div>
                        {app.resumeUrl && <a href={app.resumeUrl} target="_blank" rel="noreferrer" style={styles.resumeLink}>View Resume →</a>}
                      </div>
                      <span style={{ ...styles.statusBadge, background: (statusColor[app.status] || ["#f4f4f4", "#888"])[0], color: (statusColor[app.status] || ["#f4f4f4", "#888"])[1] }}>
                        {app.status}
                      </span>
                      <select style={styles.statusSelect} value={app.status}
                        onChange={e => updateAppStatus(app.id, e.target.value, job.id)}>
                        {["APPLIED", "REVIEWED", "ACCEPTED", "REJECTED"].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  ))
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  root: { minHeight: "100vh", background: "#f8f7f4", fontFamily: "'DM Sans', sans-serif" },
  nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 40px", background: "#fff", borderBottom: "1px solid #ebebeb" },
  brand: { fontSize: "18px", fontWeight: "700", color: "#0f0f0f", display: "flex", alignItems: "center", gap: "8px" },
  adminBadge: { fontSize: "11px", background: "#c8f04c", color: "#0f0f0f", padding: "2px 8px", borderRadius: "20px", fontWeight: "600" },
  navRight: { display: "flex", alignItems: "center", gap: "16px" },
  userName: { fontSize: "14px", color: "#555" },
  logoutBtn: { padding: "6px 14px", border: "1.5px solid #e0e0e0", borderRadius: "8px", background: "transparent", cursor: "pointer", fontSize: "13px", fontWeight: "500" },
  body: { maxWidth: "1100px", margin: "0 auto", padding: "36px 40px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px" },
  pageTitle: { fontSize: "28px", fontWeight: "700", margin: "0 0 4px", letterSpacing: "-0.8px" },
  pageSub: { fontSize: "14px", color: "#aaa", margin: 0 },
  statsRow: { display: "flex", gap: "12px" },
  statCard: { background: "#fff", borderRadius: "10px", padding: "14px 20px", border: "1px solid #ebebeb", textAlign: "center", minWidth: "80px" },
  statVal: { display: "block", fontSize: "22px", fontWeight: "700", color: "#0f0f0f" },
  statLabel: { fontSize: "12px", color: "#aaa" },
  successMsg: { background: "#e8f5e9", color: "#2e7d32", padding: "10px 16px", borderRadius: "8px", marginBottom: "16px", fontSize: "13px" },
  tabs: { display: "flex", gap: "4px", marginBottom: "20px", alignItems: "center" },
  tab: { padding: "8px 20px", border: "1.5px solid #e0e0e0", borderRadius: "8px", background: "#fff", cursor: "pointer", fontSize: "14px", fontWeight: "500", color: "#888" },
  tabActive: { background: "#0f0f0f", color: "#fff", borderColor: "#0f0f0f" },
  addBtn: { marginLeft: "auto", padding: "8px 20px", background: "#c8f04c", color: "#0f0f0f", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: "600", cursor: "pointer" },
  formCard: { background: "#fff", borderRadius: "14px", padding: "24px", border: "1px solid #ebebeb", marginBottom: "20px" },
  formTitle: { fontSize: "16px", fontWeight: "600", margin: "0 0 18px" },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "12px" },
  label: { display: "block", fontSize: "12px", fontWeight: "500", color: "#888", marginBottom: "4px" },
  input: { display: "block", width: "100%", padding: "8px 10px", border: "1.5px solid #e8e8e8", borderRadius: "8px", fontSize: "13px", outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: "#fafafa" },
  formActions: { display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "12px" },
  cancelBtn: { padding: "8px 18px", border: "1.5px solid #e0e0e0", borderRadius: "8px", background: "transparent", cursor: "pointer", fontSize: "13px" },
  saveBtn: { padding: "8px 20px", background: "#0f0f0f", color: "#fff", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer" },
  table: { background: "#fff", borderRadius: "14px", border: "1px solid #ebebeb", overflow: "hidden" },
  tableHeader: { display: "flex", padding: "12px 20px", background: "#fafafa", borderBottom: "1px solid #ebebeb", fontSize: "12px", fontWeight: "600", color: "#aaa", textTransform: "uppercase", letterSpacing: "0.5px" },
  tableRow: { display: "flex", alignItems: "center", padding: "14px 20px", borderBottom: "1px solid #f4f4f4" },
  jobName: { fontSize: "14px", fontWeight: "600", color: "#0f0f0f", marginBottom: "2px" },
  jobCompany: { fontSize: "12px", color: "#aaa" },
  statusBadge: { fontSize: "11px", fontWeight: "600", padding: "3px 10px", borderRadius: "20px" },
  actionBtn: { padding: "4px 10px", border: "1.5px solid #e0e0e0", borderRadius: "6px", background: "#fff", cursor: "pointer", fontSize: "12px", fontWeight: "500" },
  empty: { padding: "40px", textAlign: "center", color: "#aaa", fontSize: "14px" },
  appSection: { background: "#fff", borderRadius: "14px", border: "1px solid #ebebeb", marginBottom: "12px", overflow: "hidden" },
  appJobHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", cursor: "pointer", borderBottom: "1px solid #f4f4f4" },
  appJobTitle: { fontSize: "15px", fontWeight: "600", color: "#0f0f0f" },
  expand: { fontSize: "12px", color: "#aaa" },
  noApps: { padding: "16px 20px", fontSize: "13px", color: "#aaa", margin: 0 },
  appRow: { display: "flex", alignItems: "center", gap: "14px", padding: "14px 20px", borderBottom: "1px solid #f4f4f4" },
  appAvatar: { width: "36px", height: "36px", borderRadius: "50%", background: "#0f0f0f", color: "#c8f04c", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "700", flexShrink: 0 },
  appName: { fontSize: "14px", fontWeight: "600", color: "#0f0f0f" },
  appEmail: { fontSize: "12px", color: "#aaa" },
  resumeLink: { fontSize: "12px", color: "#1565c0", textDecoration: "none" },
  statusSelect: { padding: "5px 8px", border: "1.5px solid #e0e0e0", borderRadius: "6px", fontSize: "12px", fontFamily: "inherit", background: "#fff", cursor: "pointer" },
};
