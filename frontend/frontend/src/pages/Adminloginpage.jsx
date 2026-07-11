import { useState } from "react";

// Secret admin login page — not linked anywhere on the public site
// Access via: navigate("admin-login") or a secret URL like /admin
export default function AdminLoginPage({ API, setUser, navigate }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid credentials");
      setUser(data);
      navigate("admin");
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.root}>
      <div style={styles.card}>
        <div style={styles.iconWrap}>
          <span style={styles.icon}>🔐</span>
        </div>
        <h2 style={styles.title}>Admin Access</h2>
        <p style={styles.sub}>This area is restricted to authorized personnel only.</p>

        <label style={styles.label}>Email</label>
        <input style={styles.input} name="email" type="email"
          placeholder="admin@arj.com" onChange={handle} />

        <label style={styles.label}>Password</label>
        <input style={styles.input} name="password" type="password"
          placeholder="••••••••" onChange={handle} />

        {error && <div style={styles.error}>{error}</div>}

        <button style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }}
          onClick={submit} disabled={loading}>
          {loading ? "Verifying..." : "Login as Admin"}
        </button>

        <p style={styles.back} onClick={() => navigate("home")}>
          ← Back to Home
        </p>
      </div>
    </div>
  );
}

const styles = {
  root: { minHeight: "100vh", background: "#f8f7f4", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" },
  card: { width: "380px", background: "#fff", borderRadius: "16px", padding: "40px", boxShadow: "0 2px 24px rgba(0,0,0,0.08)", textAlign: "center" },
  iconWrap: { marginBottom: "16px" },
  icon: { fontSize: "40px" },
  title: { fontSize: "22px", fontWeight: "700", margin: "0 0 8px", letterSpacing: "-0.5px" },
  sub: { fontSize: "13px", color: "#aaa", margin: "0 0 28px" },
  label: { display: "block", fontSize: "13px", fontWeight: "500", color: "#555", marginBottom: "6px", textAlign: "left" },
  input: { display: "block", width: "100%", padding: "10px 12px", border: "1.5px solid #e8e8e8", borderRadius: "8px", fontSize: "14px", marginBottom: "16px", outline: "none", boxSizing: "border-box", background: "#fafafa", fontFamily: "inherit" },
  btn: { width: "100%", padding: "12px", background: "#0f0f0f", color: "#fff", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "600", cursor: "pointer", marginTop: "4px" },
  error: { background: "#fff3f3", color: "#cc3333", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", marginBottom: "12px", textAlign: "left" },
  back: { fontSize: "13px", color: "#aaa", marginTop: "20px", cursor: "pointer" },
};
