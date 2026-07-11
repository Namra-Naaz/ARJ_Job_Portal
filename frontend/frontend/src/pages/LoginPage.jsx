import { useState } from "react";

// Normal user login/signup — NO admin tab visible here
export default function LoginPage({ API, setUser, navigate }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "", city: "", phoneNumber: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    setLoading(true);
    try {
      const url = isLogin ? `${API}/auth/login` : `${API}/auth/signup`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");
      setUser(data);
      navigate("jobs");
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.root}>
      {/* Left branding panel */}
      <div style={styles.left}>
        <div style={styles.brand} onClick={() => navigate("home")} >
          <div style={styles.brandIcon}>◈</div>
          <span style={styles.brandName}>ARJ Jobs</span>
        </div>
        <div style={styles.tagline}>
          <h1 style={styles.heroText}>Find work<br />that matters.</h1>
          <p style={styles.heroSub}>Connecting talent with opportunity across India.</p>
        </div>
        <div style={styles.stats}>
          {[["2,400+", "Jobs Posted"], ["1,800+", "Companies"], ["12k+", "Applicants"]].map(([n, l]) => (
            <div key={l} style={styles.stat}>
              <span style={styles.statNum}>{n}</span>
              <span style={styles.statLabel}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel — only Login / Signup, no Admin tab */}
      <div style={styles.right}>
        <div style={styles.card}>

          {/* Login / Sign up toggle */}
          <div style={styles.tabs}>
            <button onClick={() => { setIsLogin(true); setError(""); }}
              style={{ ...styles.tab, ...(isLogin ? styles.tabActive : {}) }}>
              Login
            </button>
            <button onClick={() => { setIsLogin(false); setError(""); }}
              style={{ ...styles.tab, ...(!isLogin ? styles.tabActive : {}) }}>
              Sign Up
            </button>
          </div>

          <h2 style={styles.cardTitle}>
            {isLogin ? "Welcome back 👋" : "Create your account"}
          </h2>

          {/* Sign up only fields */}
          {!isLogin && (
            <>
              <label style={styles.label}>Full name</label>
              <input style={styles.input} name="name" placeholder="Arjun Sharma" onChange={handle} />
              <label style={styles.label}>City</label>
              <input style={styles.input} name="city" placeholder="Pune" onChange={handle} />
              <label style={styles.label}>Phone number</label>
              <input style={styles.input} name="phoneNumber" placeholder="9999999999" onChange={handle} />
            </>
          )}

          <label style={styles.label}>Email address</label>
          <input style={styles.input} name="email" type="email" placeholder="you@email.com" onChange={handle} />

          <label style={styles.label}>Password</label>
          <input style={styles.input} name="password" type="password" placeholder="••••••••" onChange={handle} />

          {error && <div style={styles.error}>{error}</div>}

          <button style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }} onClick={submit} disabled={loading}>
            {loading ? "Please wait..." : isLogin ? "Login" : "Create Account"}
          </button>

          <p style={styles.toggle}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span style={styles.link} onClick={() => { setIsLogin(!isLogin); setError(""); }}>
              {isLogin ? "Sign up free" : "Login"}
            </span>
          </p>

          {/* Back to home */}
          <p style={styles.backHome} onClick={() => navigate("home")}>
            ← Back to Home
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  root: { display: "flex", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", background: "#f8f7f4" },
  left: { flex: 1, background: "#0f0f0f", color: "#fff", padding: "48px", display: "flex", flexDirection: "column", justifyContent: "space-between" },
  brand: { display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" },
  brandIcon: { fontSize: "22px", color: "#c8f04c" },
  brandName: { fontSize: "18px", fontWeight: "600", letterSpacing: "-0.3px" },
  tagline: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" },
  heroText: { fontSize: "52px", fontWeight: "700", lineHeight: 1.1, letterSpacing: "-2px", margin: "0 0 16px" },
  heroSub: { fontSize: "16px", color: "#888", margin: 0 },
  stats: { display: "flex", gap: "32px" },
  stat: { display: "flex", flexDirection: "column", gap: "4px" },
  statNum: { fontSize: "22px", fontWeight: "700", color: "#c8f04c" },
  statLabel: { fontSize: "12px", color: "#666" },
  right: { width: "440px", display: "flex", alignItems: "center", justifyContent: "center", padding: "32px" },
  card: { width: "100%", background: "#fff", borderRadius: "16px", padding: "36px", boxShadow: "0 2px 24px rgba(0,0,0,0.06)" },
  tabs: { display: "flex", background: "#f4f4f4", borderRadius: "8px", padding: "3px", marginBottom: "24px" },
  tab: { flex: 1, padding: "9px", border: "none", background: "transparent", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: "500", color: "#888", transition: "all 0.2s" },
  tabActive: { background: "#fff", color: "#0f0f0f", boxShadow: "0 1px 4px rgba(0,0,0,0.1)" },
  cardTitle: { fontSize: "22px", fontWeight: "700", margin: "0 0 24px", color: "#0f0f0f", letterSpacing: "-0.5px" },
  label: { display: "block", fontSize: "13px", fontWeight: "500", color: "#555", marginBottom: "6px" },
  input: { display: "block", width: "100%", padding: "10px 12px", border: "1.5px solid #e8e8e8", borderRadius: "8px", fontSize: "14px", marginBottom: "16px", outline: "none", boxSizing: "border-box", background: "#fafafa", fontFamily: "inherit" },
  btn: { width: "100%", padding: "12px", background: "#0f0f0f", color: "#fff", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "600", cursor: "pointer", marginTop: "8px", transition: "opacity 0.2s" },
  error: { background: "#fff3f3", color: "#cc3333", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", marginBottom: "12px" },
  toggle: { textAlign: "center", fontSize: "13px", color: "#888", marginTop: "16px", marginBottom: 0 },
  link: { color: "#0f0f0f", fontWeight: "600", cursor: "pointer", textDecoration: "underline" },
  backHome: { textAlign: "center", fontSize: "13px", color: "#aaa", marginTop: "16px", cursor: "pointer" },
};
