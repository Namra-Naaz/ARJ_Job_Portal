import { useState } from "react";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import JobListings from "./pages/JobListings";
import AdminDashboard from "./pages/AdminDashboard";
import JobApplicationPage from "./pages/JobApplicationPage";

const API = "http://localhost:8080/api";

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);

  const navigate = (p, data = null) => {
    setPage(p);
    if (data) setSelectedJob(data);
    window.scrollTo(0, 0);
  };

  const logout = () => {
    setUser(null);
    navigate("home");
  };

  return (
    <div>
      {/* Public pages */}
      {page === "home"       && <HomePage navigate={navigate} />}
      {page === "login"      && <LoginPage API={API} setUser={setUser} navigate={navigate} />}
      {page === "register"   && <LoginPage API={API} setUser={setUser} navigate={navigate} startOnSignup />}

      {/* Hidden admin login — only accessible via navigate("admin-login") */}
      {page === "admin-login" && <AdminLoginPage API={API} setUser={setUser} navigate={navigate} />}

      {/* User pages */}
      {page === "jobs"  && <JobListings API={API} user={user} navigate={navigate} logout={logout} />}
      {page === "apply" && <JobApplicationPage API={API} user={user} job={selectedJob} navigate={navigate} />}

      {/* Admin pages */}
      {page === "admin" && <AdminDashboard API={API} user={user} navigate={navigate} logout={logout} />}
    </div>
  );
}
