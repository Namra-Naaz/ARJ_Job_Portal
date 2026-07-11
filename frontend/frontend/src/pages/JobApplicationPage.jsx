import { useState } from "react";

export default function JobApplicationPage({ API, user, job, navigate }) {
  const [form, setForm] = useState({ coverLetter: "", resumeUrl: "" });
  const [status, setStatus] = useState(null); // null | "success" | "error"
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.resumeUrl) { setMsg("Please enter your resume link."); setStatus("error"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API}/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, jobId: job.id, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to apply");
      setStatus("success");
      setMsg("Application submitted successfully!");
    } catch (e) {
      setStatus("error");
      setMsg(e.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.root}>
      <nav style={styles.nav}>
        <div style={styles.brand}>◈ <span>ARJ Jobs</span></div>
        <button style={styles.back} onClick={() => navigate("jobs")}>← Back to Jobs</button>
      </nav>

      <div style={styles.body}>
        <div style={styles.jobSummary}>
          <div style={styles.avatar}>{job?.company?.[0] || "?"}</div>
          <div>
            <h2 style={styles.jobTitle}>{job?.title}</h2>
            <p style={styles.jobMeta}>{job?.company} · {job?.location} · {job?.jobType}</p>
            <p style={styles.salary}>💰 {job?.salary || "Not disclosed"}</p>
          </div>
        </div>

        {job?.description && (
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>About this role</h3>
            <p style={styles.desc}>{job.description}</p>
          </div>
        )}

        {status === "success" ? (
          <div style={styles.successBox}>
            <div style={styles.successIcon}>✓</div>
            <h3 style={styles.successTitle}>Application Submitted!</h3>
            <p style={styles.successSub}>We've received your application for <strong>{job?.title}</strong>. Good luck!</p>
            <button style={styles.btn} onClick={() => navigate("jobs")}>Browse More Jobs</button>
          </div>
        ) : (
          <div style={styles.form}>
            <h3 style={styles.sectionTitle}>Your Application</h3>

            <div style={styles.applicantInfo}>
              <div style={styles.infoRow}><span style={styles.infoLabel}>Name</span><span>{user?.name}</span></div>
              <div style={styles.infoRow}><span style={styles.infoLabel}>Email</span><span>{user?.email}</span></div>
              <div style={styles.infoRow}><span style={styles.infoLabel}>City</span><span>{user?.city || "—"}</span></div>
            </div>

            <label style={styles.label}>Resume Link <span style={styles.required}>*</span></label>
            <input style={styles.input} name="resumeUrl" placeholder="https://drive.google.com/your-resume" onChange={handle} />
            <p style={styles.hint}>Paste a Google Drive, Dropbox, or any public link to your resume PDF.</p>

            <label style={styles.label}>Cover Letter</label>
            <textarea style={styles.textarea} name="coverLetter" rows={5}
              placeholder={`Hi ${job?.company} team,\n\nI'm excited to apply for the ${job?.title} position...`}
              onChange={handle} />

            {status === "error" && <div style={styles.error}>{msg}</div>}

            <div style={styles.actions}>
              <button style={styles.cancelBtn} onClick={() => navigate("jobs")}>Cancel</button>
              <button style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }} onClick={submit} disabled={loading}>
                {loading ? "Submitting..." : "Submit Application →"}
              </button>
            </div>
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
  back: { padding: "6px 14px", border: "1.5px solid #e0e0e0", borderRadius: "8px", background: "transparent", cursor: "pointer", fontSize: "13px", fontWeight: "500" },
  body: { maxWidth: "680px", margin: "0 auto", padding: "40px 24px" },
  jobSummary: { display: "flex", gap: "18px", alignItems: "flex-start", background: "#fff", borderRadius: "14px", padding: "24px", border: "1px solid #ebebeb", marginBottom: "20px" },
  avatar: { width: "52px", height: "52px", borderRadius: "12px", background: "#0f0f0f", color: "#c8f04c", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: "700", flexShrink: 0 },
  jobTitle: { fontSize: "20px", fontWeight: "700", margin: "0 0 4px", color: "#0f0f0f", letterSpacing: "-0.3px" },
  jobMeta: { fontSize: "14px", color: "#888", margin: "0 0 4px" },
  salary: { fontSize: "14px", color: "#555", margin: 0 },
  section: { background: "#fff", borderRadius: "14px", padding: "24px", border: "1px solid #ebebeb", marginBottom: "20px" },
  sectionTitle: { fontSize: "16px", fontWeight: "600", margin: "0 0 12px", color: "#0f0f0f" },
  desc: { fontSize: "14px", color: "#666", lineHeight: 1.7, margin: 0 },
  form: { background: "#fff", borderRadius: "14px", padding: "24px", border: "1px solid #ebebeb" },
  applicantInfo: { background: "#f8f7f4", borderRadius: "10px", padding: "14px 18px", marginBottom: "20px" },
  infoRow: { display: "flex", justifyContent: "space-between", fontSize: "13px", padding: "4px 0", color: "#555" },
  infoLabel: { color: "#aaa", fontWeight: "500" },
  label: { display: "block", fontSize: "13px", fontWeight: "500", color: "#555", marginBottom: "6px" },
  required: { color: "#e53935" },
  input: { display: "block", width: "100%", padding: "10px 12px", border: "1.5px solid #e8e8e8", borderRadius: "8px", fontSize: "14px", marginBottom: "4px", outline: "none", boxSizing: "border-box", background: "#fafafa", fontFamily: "inherit" },
  hint: { fontSize: "12px", color: "#aaa", marginBottom: "16px", marginTop: "4px" },
  textarea: { display: "block", width: "100%", padding: "10px 12px", border: "1.5px solid #e8e8e8", borderRadius: "8px", fontSize: "14px", marginBottom: "16px", outline: "none", boxSizing: "border-box", background: "#fafafa", fontFamily: "inherit", resize: "vertical" },
  error: { background: "#fff3f3", color: "#cc3333", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", marginBottom: "12px" },
  actions: { display: "flex", gap: "12px", justifyContent: "flex-end" },
  cancelBtn: { padding: "10px 20px", border: "1.5px solid #e0e0e0", borderRadius: "8px", background: "transparent", cursor: "pointer", fontSize: "14px", fontWeight: "500" },
  btn: { padding: "10px 24px", background: "#0f0f0f", color: "#fff", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: "600", cursor: "pointer" },
  successBox: { background: "#fff", borderRadius: "14px", padding: "48px 24px", border: "1px solid #ebebeb", textAlign: "center" },
  successIcon: { width: "56px", height: "56px", borderRadius: "50%", background: "#c8f04c", color: "#0f0f0f", fontSize: "24px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" },
  successTitle: { fontSize: "22px", fontWeight: "700", margin: "0 0 8px", letterSpacing: "-0.3px" },
  successSub: { fontSize: "14px", color: "#888", margin: "0 0 24px" },
};
