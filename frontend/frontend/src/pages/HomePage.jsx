import { useState, useEffect } from "react";

export default function HomePage({ navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={s.root}>
      {/* ── NAVBAR ── */}
      <nav style={{ ...s.nav, ...(scrolled ? s.navScrolled : {}) }}>
        <div style={s.navInner}>
          <div style={s.logo}>
            <span style={s.logoIcon}>◈</span>
            <span style={s.logoText}>ARJ Jobs</span>
          </div>
          <div style={s.navLinks}>
            {["home", "about", "features", "owner"].map((id) => (
              <button key={id} style={s.navLink} onClick={() => scrollTo(id)}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>
          <div style={s.navActions}>
            <button style={s.loginBtn} onClick={() => navigate("login")}>Login</button>
            <button style={s.registerBtn} onClick={() => navigate("register")}>Register</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" style={s.hero}>
        <div style={s.heroOverlay} />
        <div style={s.heroContent}>
          <div style={s.heroBadge}>🚀 India's #1 Job Portal</div>
          <h1 style={s.heroTitle}>Find Work<br />That <span style={s.heroAccent}>Matters.</span></h1>
          <p style={s.heroSub}>
            Connecting talented professionals with top companies across India.
            Your dream job is just one click away.
          </p>
          <div style={s.heroButtons}>
            <button style={s.heroCta} onClick={() => navigate("register")}>Get Started Free →</button>
            <button style={s.heroCtaOutline} onClick={() => scrollTo("features")}>Learn More</button>
          </div>
          <div style={s.heroStats}>
            {[["12,000+", "Job Seekers"], ["2,400+", "Jobs Posted"], ["1,800+", "Companies"], ["95%", "Success Rate"]].map(([n, l]) => (
              <div key={l} style={s.heroStat}>
                <span style={s.heroStatNum}>{n}</span>
                <span style={s.heroStatLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={s.heroImageWrap}>
          <div style={s.heroImageCard}>
            <div style={s.heroCardInner}>
              <div style={s.jobPreviewCard}>
                <div style={s.jpAvatar}>G</div>
                <div>
                  <div style={s.jpTitle}>Senior Developer</div>
                  <div style={s.jpComp}>Google India · Bangalore</div>
                </div>
                <div style={s.jpSalary}>₹24 LPA</div>
              </div>
              <div style={s.jobPreviewCard}>
                <div style={{ ...s.jpAvatar, background: "#4285f4" }}>M</div>
                <div>
                  <div style={s.jpTitle}>Product Manager</div>
                  <div style={s.jpComp}>Microsoft · Pune</div>
                </div>
                <div style={s.jpSalary}>₹30 LPA</div>
              </div>
              <div style={s.jobPreviewCard}>
                <div style={{ ...s.jpAvatar, background: "#ff6d00" }}>A</div>
                <div>
                  <div style={s.jpTitle}>UI/UX Designer</div>
                  <div style={s.jpComp}>Amazon · Hyderabad</div>
                </div>
                <div style={s.jpSalary}>₹18 LPA</div>
              </div>
              <div style={s.newBadge}>✨ 24 new jobs today</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={s.about}>
        <div style={s.sectionInner}>
          <div style={s.aboutText}>
            <span style={s.sectionLabel}>About Us</span>
            <h2 style={s.sectionTitle}>We're on a mission to make hiring human again.</h2>
            <p style={s.sectionBody}>
              ARJ Jobs was founded with a simple belief — finding the right job shouldn't be complicated.
              We built a platform that cuts through the noise, connects real people with real opportunities,
              and makes the hiring process transparent, fast, and fair.
            </p>
            <p style={s.sectionBody}>
              Whether you're a fresher looking for your first break or an experienced professional
              seeking your next challenge — ARJ Jobs is your partner every step of the way.
            </p>
            <div style={s.aboutHighlights}>
              {["Verified companies only", "Free for job seekers", "Direct recruiter connect", "Real-time application tracking"].map(h => (
                <div key={h} style={s.highlight}>
                  <span style={s.highlightCheck}>✓</span> {h}
                </div>
              ))}
            </div>
          </div>
          <div style={s.aboutImageSide}>
            <div style={s.aboutImageBox}>
              <div style={s.aboutImgPlaceholder}>
                <div style={s.aboutImgIcon}>🏢</div>
                <p style={s.aboutImgText}>Trusted by 1,800+ companies</p>
                <div style={s.companyLogos}>
                  {["TCS", "Infosys", "Wipro", "HCL", "Tech M"].map(c => (
                    <span key={c} style={s.companyChip}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={s.features}>
        <div style={s.featuresInner}>
          <div style={s.sectionHeader}>
            <span style={s.sectionLabel}>Why ARJ Jobs</span>
            <h2 style={s.sectionTitle}>Everything you need to land your dream job</h2>
          </div>
          <div style={s.featuresGrid}>
            {[
              { icon: "🔍", title: "Smart Job Search", desc: "Filter by location, salary, job type and category to find exactly what you're looking for." },
              { icon: "⚡", title: "One-Click Apply", desc: "Apply to multiple jobs instantly with your saved profile and resume link." },
              { icon: "📊", title: "Application Tracking", desc: "Know exactly where you stand. Track every application from applied to accepted." },
              { icon: "🔔", title: "Real-time Updates", desc: "Get instant status updates when recruiters review or respond to your application." },
              { icon: "🔒", title: "Secure & Private", desc: "Your data is safe with us. We never share your information without consent." },
              { icon: "📱", title: "Works Everywhere", desc: "Access ARJ Jobs from any device — desktop, tablet, or mobile." },
            ].map(f => (
              <div key={f.title} style={s.featureCard}>
                <div style={s.featureIcon}>{f.icon}</div>
                <h3 style={s.featureTitle}>{f.title}</h3>
                <p style={s.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OWNER ── */}
      <section id="owner" style={s.owner}>
        <div style={s.ownerInner}>
          <div style={s.sectionHeader}>
            <span style={s.sectionLabel}>Meet the Founder</span>
            <h2 style={s.sectionTitle}>The person behind ARJ Jobs</h2>
          </div>
          <div style={s.ownerCard}>
            <div style={s.ownerAvatarWrap}>
              <div style={s.ownerAvatar}>AR</div>
              <div style={s.ownerAvatarBg} />
            </div>
            <div style={s.ownerInfo}>
              <h3 style={s.ownerName}>Arjun Rajput</h3>
              <p style={s.ownerRole}>Founder & CEO, ARJ Jobs</p>
              <p style={s.ownerBio}>
                With over 8 years of experience in HR technology and talent acquisition, Arjun built
                ARJ Jobs to solve a problem he experienced firsthand — the gap between talented job
                seekers and the right opportunities.
              </p>
              <p style={s.ownerBio}>
                "I believe every person deserves a fair shot at their dream career. ARJ Jobs is our
                commitment to making that happen — one placement at a time."
              </p>
              <div style={s.ownerDetails}>
                {[["📍", "Pune, Maharashtra"], ["🎓", "B.Tech Computer Science, COEP"], ["💼", "Ex-TCS, Ex-Infosys HR Tech"]].map(([icon, text]) => (
                  <div key={text} style={s.ownerDetail}><span>{icon}</span> {text}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={s.cta}>
        <h2 style={s.ctaTitle}>Ready to find your next opportunity?</h2>
        <p style={s.ctaSub}>Join 12,000+ professionals who found their dream job through ARJ Jobs.</p>
        <button style={s.ctaBtn} onClick={() => navigate("register")}>Create Free Account →</button>
      </section>

      {/* ── FOOTER ── */}
      <footer style={s.footer}>
        <div style={s.footerInner}>
          <div style={s.footerBrand}>
            <div style={s.logo}>
              <span style={s.logoIcon}>◈</span>
              <span style={{ ...s.logoText, color: "#fff" }}>ARJ Jobs</span>
            </div>
            <p style={s.footerTagline}>Find Work That Matters.</p>
          </div>
          <div style={s.footerLinks}>
            <div style={s.footerCol}>
              <div style={s.footerColTitle}>Platform</div>
              {["Browse Jobs", "Post a Job", "Companies", "Salaries"].map(l => <div key={l} style={s.footerLink}>{l}</div>)}
            </div>
            <div style={s.footerCol}>
              <div style={s.footerColTitle}>Company</div>
              {["About Us", "Careers", "Blog", "Press"].map(l => <div key={l} style={s.footerLink}>{l}</div>)}
            </div>
            <div style={s.footerCol}>
              <div style={s.footerColTitle}>Support</div>
              {["Help Center", "Contact Us", "Privacy Policy", "Terms"].map(l => <div key={l} style={s.footerLink}>{l}</div>)}
            </div>
          </div>
        </div>
        <div style={s.footerBottom}>
          <span>© 2026 ARJ Jobs. All rights reserved.</span>
          <span>Made with ❤️ in Pune, India</span>
          {/* Hidden admin access — small and subtle, only admins know about it */}
          <span style={s.adminAccess} onClick={() => navigate("admin-login")}>⚙</span>
        </div>
      </footer>
    </div>
  );
}

const s = {
  root: { fontFamily: "'DM Sans', sans-serif", color: "#0f0f0f", overflowX: "hidden" },

  // NAV
  nav: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0", transition: "all 0.3s" },
  navScrolled: { background: "rgba(255,255,255,0.96)", backdropFilter: "blur(12px)", borderBottom: "1px solid #ebebeb", boxShadow: "0 2px 20px rgba(0,0,0,0.06)" },
  navInner: { maxWidth: "1200px", margin: "0 auto", padding: "18px 40px", display: "flex", alignItems: "center", gap: "32px" },
  logo: { display: "flex", alignItems: "center", gap: "8px", textDecoration: "none" },
  logoIcon: { fontSize: "22px", color: "#c8f04c" },
  logoText: { fontSize: "18px", fontWeight: "700", letterSpacing: "-0.3px", color: "#0f0f0f" },
  navLinks: { display: "flex", gap: "4px", flex: 1 },
  navLink: { padding: "6px 14px", background: "transparent", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: "500", color: "rgba(255,255,255,0.85)", borderRadius: "8px", transition: "all 0.2s" },
  navActions: { display: "flex", gap: "8px" },
  loginBtn: { padding: "8px 20px", border: "1.5px solid rgba(255,255,255,0.3)", borderRadius: "8px", background: "transparent", color: "#fff", cursor: "pointer", fontSize: "14px", fontWeight: "500", transition: "all 0.2s" },
  registerBtn: { padding: "8px 20px", border: "none", borderRadius: "8px", background: "#c8f04c", color: "#0f0f0f", cursor: "pointer", fontSize: "14px", fontWeight: "600", transition: "all 0.2s" },

  // HERO
  hero: { minHeight: "100vh", background: "#0f0f0f", display: "flex", alignItems: "center", padding: "120px 40px 80px", maxWidth: "100%", position: "relative", overflow: "hidden" },
  heroOverlay: { position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 50%, rgba(200,240,76,0.08) 0%, transparent 60%)", pointerEvents: "none" },
  heroContent: { flex: 1, maxWidth: "560px", position: "relative", zIndex: 1 },
  heroBadge: { display: "inline-block", background: "rgba(200,240,76,0.12)", color: "#c8f04c", padding: "6px 16px", borderRadius: "20px", fontSize: "13px", fontWeight: "500", marginBottom: "24px", border: "1px solid rgba(200,240,76,0.2)" },
  heroTitle: { fontSize: "68px", fontWeight: "800", lineHeight: 1.0, letterSpacing: "-3px", color: "#fff", margin: "0 0 20px" },
  heroAccent: { color: "#c8f04c" },
  heroSub: { fontSize: "17px", color: "#888", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "440px" },
  heroButtons: { display: "flex", gap: "12px", marginBottom: "48px" },
  heroCta: { padding: "14px 28px", background: "#c8f04c", color: "#0f0f0f", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: "700", cursor: "pointer" },
  heroCtaOutline: { padding: "14px 28px", background: "transparent", color: "#fff", border: "1.5px solid rgba(255,255,255,0.2)", borderRadius: "10px", fontSize: "15px", fontWeight: "500", cursor: "pointer" },
  heroStats: { display: "flex", gap: "32px" },
  heroStat: { display: "flex", flexDirection: "column" },
  heroStatNum: { fontSize: "24px", fontWeight: "700", color: "#fff", letterSpacing: "-0.5px" },
  heroStatLabel: { fontSize: "12px", color: "#666" },
  heroImageWrap: { flex: 1, display: "flex", justifyContent: "center", alignItems: "center", position: "relative", zIndex: 1 },
  heroImageCard: { width: "360px" },
  heroCardInner: { background: "rgba(255,255,255,0.05)", borderRadius: "20px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(10px)" },
  jobPreviewCard: { display: "flex", alignItems: "center", gap: "12px", background: "rgba(255,255,255,0.06)", borderRadius: "12px", padding: "14px", marginBottom: "10px", border: "1px solid rgba(255,255,255,0.06)" },
  jpAvatar: { width: "40px", height: "40px", borderRadius: "10px", background: "#34a853", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "700", fontSize: "16px", flexShrink: 0 },
  jpTitle: { fontSize: "14px", fontWeight: "600", color: "#fff", marginBottom: "2px" },
  jpComp: { fontSize: "12px", color: "#888" },
  jpSalary: { marginLeft: "auto", fontSize: "13px", fontWeight: "600", color: "#c8f04c" },
  newBadge: { textAlign: "center", fontSize: "12px", color: "#888", paddingTop: "8px" },

  // ABOUT
  about: { padding: "100px 40px", background: "#fff" },
  sectionInner: { maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "80px", alignItems: "center" },
  aboutText: { flex: 1 },
  sectionLabel: { fontSize: "12px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#c8a800", background: "#fffbea", padding: "4px 12px", borderRadius: "20px" },
  sectionTitle: { fontSize: "38px", fontWeight: "700", letterSpacing: "-1px", lineHeight: 1.2, margin: "16px 0 20px", color: "#0f0f0f" },
  sectionBody: { fontSize: "15px", color: "#666", lineHeight: 1.8, marginBottom: "16px" },
  aboutHighlights: { marginTop: "24px", display: "flex", flexDirection: "column", gap: "10px" },
  highlight: { display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "#444", fontWeight: "500" },
  highlightCheck: { width: "22px", height: "22px", background: "#0f0f0f", color: "#c8f04c", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", flexShrink: 0 },
  aboutImageSide: { flex: 1 },
  aboutImageBox: { borderRadius: "20px", overflow: "hidden" },
  aboutImgPlaceholder: { background: "#f8f7f4", borderRadius: "20px", padding: "48px 32px", textAlign: "center", border: "2px dashed #e0e0e0" },
  aboutImgIcon: { fontSize: "48px", marginBottom: "12px" },
  aboutImgText: { fontSize: "15px", color: "#888", marginBottom: "20px" },
  companyLogos: { display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" },
  companyChip: { padding: "6px 16px", background: "#fff", border: "1px solid #e0e0e0", borderRadius: "20px", fontSize: "13px", fontWeight: "500", color: "#555" },

  // FEATURES
  features: { padding: "100px 40px", background: "#f8f7f4" },
  featuresInner: { maxWidth: "1100px", margin: "0 auto" },
  sectionHeader: { textAlign: "center", marginBottom: "56px" },
  featuresGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" },
  featureCard: { background: "#fff", borderRadius: "16px", padding: "28px", border: "1px solid #ebebeb" },
  featureIcon: { fontSize: "32px", marginBottom: "16px" },
  featureTitle: { fontSize: "17px", fontWeight: "600", margin: "0 0 10px", color: "#0f0f0f" },
  featureDesc: { fontSize: "14px", color: "#888", lineHeight: 1.7, margin: 0 },

  // OWNER
  owner: { padding: "100px 40px", background: "#fff" },
  ownerInner: { maxWidth: "1100px", margin: "0 auto" },
  ownerCard: { display: "flex", gap: "60px", alignItems: "flex-start", background: "#f8f7f4", borderRadius: "24px", padding: "48px" },
  ownerAvatarWrap: { position: "relative", flexShrink: 0 },
  ownerAvatar: { width: "140px", height: "140px", borderRadius: "24px", background: "#0f0f0f", color: "#c8f04c", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "42px", fontWeight: "700", position: "relative", zIndex: 1 },
  ownerAvatarBg: { position: "absolute", inset: "-8px", background: "#c8f04c", borderRadius: "28px", zIndex: 0, opacity: 0.3 },
  ownerInfo: { flex: 1 },
  ownerName: { fontSize: "28px", fontWeight: "700", margin: "0 0 4px", letterSpacing: "-0.5px" },
  ownerRole: { fontSize: "14px", color: "#888", margin: "0 0 20px" },
  ownerBio: { fontSize: "15px", color: "#555", lineHeight: 1.8, marginBottom: "14px" },
  ownerDetails: { display: "flex", flexDirection: "column", gap: "8px", marginTop: "20px" },
  ownerDetail: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#555" },

  // CTA
  cta: { background: "#0f0f0f", padding: "80px 40px", textAlign: "center" },
  ctaTitle: { fontSize: "42px", fontWeight: "700", color: "#fff", margin: "0 0 12px", letterSpacing: "-1px" },
  ctaSub: { fontSize: "16px", color: "#888", margin: "0 0 32px" },
  ctaBtn: { padding: "16px 36px", background: "#c8f04c", color: "#0f0f0f", border: "none", borderRadius: "12px", fontSize: "16px", fontWeight: "700", cursor: "pointer" },

  // FOOTER
  footer: { background: "#080808", padding: "60px 40px 0" },
  footerInner: { maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", paddingBottom: "48px", borderBottom: "1px solid rgba(255,255,255,0.08)" },
  footerBrand: {},
  footerTagline: { fontSize: "13px", color: "#555", marginTop: "8px" },
  footerLinks: { display: "flex", gap: "60px" },
  footerCol: {},
  footerColTitle: { fontSize: "12px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "#555", marginBottom: "16px" },
  footerLink: { fontSize: "14px", color: "#888", marginBottom: "10px", cursor: "pointer" },
  footerBottom: { maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", padding: "20px 0", fontSize: "13px", color: "#555" },
  adminAccess: { color: "#222", cursor: "pointer", fontSize: "16px", opacity: 0.3 },
};
