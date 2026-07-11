import { useState, useEffect } from "react";

export default function JobListings({ API, user, navigate, logout }) {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/jobs`)
      .then((r) => r.json())
      .then((d) => { setJobs(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const categories = ["All", ...new Set(jobs.map((j) => j.category).filter(Boolean))];

  const filtered = jobs.filter((j) => {
    const q = search.toLowerCase();
    const matchSearch = j.title?.toLowerCase().includes(q) || j.company?.toLowerCase().includes(q) || j.location?.toLowerCase().includes(q);
    const matchCat = filter === "All" || j.category === filter;
    return matchSearch && matchCat && j.active;
  });

  return (
    <div style={styles.root}>
      <nav style={styles.nav}>
        <div style={styles.brand}>◈ <span style={styles.brandName}>ARJ Jobs</span></div>
        <div style={styles.navRight}>
          <span style={styles.userName}>Hi, {user?.name?.split(" ")[0]} 👋</span>
          <button style={styles.logoutBtn} onClick={logout}>Logout</button>
        </div>
      </nav>

      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Find your next opportunity</h1>
        <p style={styles.heroSub}>{jobs.filter(j => j.active).length} jobs available right now</p>
        <div style={styles.searchBar}>
          <span style={styles.searchIcon}>⌕</span>
          <input style={styles.searchInput} placeholder="Search by title, company or location..."
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div style={styles.body}>
        <div style={styles.filters}>
          {categories.map((c) => (
            <button key={c} onClick={() => setFilter(c)}
              style={{ ...styles.filterBtn, ...(filter === c ? styles.filterActive : {}) }}>
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={styles.empty}>Loading jobs...</div>
        ) : filtered.length === 0 ? (
          <div style={styles.empty}>No jobs found. Try a different search.</div>
        ) : (
          <div style={styles.grid}>
            {filtered.map((job) => (
              <JobCard key={job.id} job={job} onApply={() => navigate("apply", job)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function JobCard({ job, onApply }) {
  const typeColor = { "Full-Time": "#e8f5e9", "Part-Time": "#fff8e1", "Remote": "#e3f2fd" };
  const typeText = { "Full-Time": "#2e7d32", "Part-Time": "#f57f17", "Remote": "#1565c0" };

  return (
    <div style={styles.card}>
      <div style={styles.cardTop}>
        <div style={styles.companyAvatar}>{job.company?.[0] || "?"}</div>
        <div>
          <h3 style={styles.jobTitle}>{job.title}</h3>
          <p style={styles.company}>{job.company}</p>
        </div>
      </div>
      <div style={styles.cardMeta}>
        <span style={styles.metaItem}>📍 {job.location || "Remote"}</span>
        <span style={styles.metaItem}>💰 {job.salary || "Not disclosed"}</span>
      </div>
      {job.description && (
        <p style={styles.desc}>{job.description.slice(0, 100)}{job.description.length > 100 ? "..." : ""}</p>
      )}
      <div style={styles.cardBottom}>
        <span style={{ ...styles.badge, background: typeColor[job.jobType] || "#f4f4f4", color: typeText[job.jobType] || "#555" }}>
          {job.jobType || "Full-Time"}
        </span>
        <button style={styles.applyBtn} onClick={onApply}>Apply Now →</button>
      </div>
    </div>
  );
}

const styles = {
  root: { minHeight: "100vh", background: "#f8f7f4", fontFamily: "'DM Sans', sans-serif" },
  nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 40px", background: "#fff", borderBottom: "1px solid #ebebeb" },
  brand: { fontSize: "18px", fontWeight: "700", color: "#0f0f0f", display: "flex", alignItems: "center", gap: "8px" },
  brandName: { letterSpacing: "-0.3px" },
  navRight: { display: "flex", alignItems: "center", gap: "16px" },
  userName: { fontSize: "14px", color: "#555" },
  logoutBtn: { padding: "6px 14px", border: "1.5px solid #e0e0e0", borderRadius: "8px", background: "transparent", cursor: "pointer", fontSize: "13px", fontWeight: "500" },
  hero: { background: "#0f0f0f", color: "#fff", padding: "52px 40px", textAlign: "center" },
  heroTitle: { fontSize: "40px", fontWeight: "700", margin: "0 0 8px", letterSpacing: "-1.5px" },
  heroSub: { color: "#888", fontSize: "15px", margin: "0 0 28px" },
  searchBar: { maxWidth: "560px", margin: "0 auto", background: "#fff", borderRadius: "12px", display: "flex", alignItems: "center", padding: "4px 16px" },
  searchIcon: { fontSize: "20px", color: "#aaa", marginRight: "8px" },
  searchInput: { flex: 1, border: "none", outline: "none", fontSize: "15px", padding: "10px 0", fontFamily: "inherit", color: "#0f0f0f" },
  body: { maxWidth: "1100px", margin: "0 auto", padding: "32px 40px" },
  filters: { display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" },
  filterBtn: { padding: "6px 16px", border: "1.5px solid #e0e0e0", borderRadius: "20px", background: "#fff", cursor: "pointer", fontSize: "13px", fontWeight: "500", color: "#555", transition: "all 0.15s" },
  filterActive: { background: "#0f0f0f", color: "#fff", borderColor: "#0f0f0f" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" },
  card: { background: "#fff", borderRadius: "14px", padding: "22px", border: "1px solid #ebebeb", transition: "box-shadow 0.2s", cursor: "default" },
  cardTop: { display: "flex", gap: "14px", alignItems: "flex-start", marginBottom: "14px" },
  companyAvatar: { width: "44px", height: "44px", borderRadius: "10px", background: "#0f0f0f", color: "#c8f04c", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: "700", flexShrink: 0 },
  jobTitle: { fontSize: "16px", fontWeight: "600", margin: "0 0 3px", color: "#0f0f0f" },
  company: { fontSize: "13px", color: "#888", margin: 0 },
  cardMeta: { display: "flex", gap: "16px", marginBottom: "12px" },
  metaItem: { fontSize: "13px", color: "#666" },
  desc: { fontSize: "13px", color: "#888", lineHeight: 1.6, margin: "0 0 16px" },
  cardBottom: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  badge: { fontSize: "12px", fontWeight: "500", padding: "4px 10px", borderRadius: "20px" },
  applyBtn: { padding: "8px 18px", background: "#0f0f0f", color: "#fff", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer" },
  empty: { textAlign: "center", padding: "60px", color: "#aaa", fontSize: "15px" },
};
