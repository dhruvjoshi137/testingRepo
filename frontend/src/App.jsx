import { useState } from "react";
import VolunteerRegistrationForm from "./components/VolunteerRegistrationForm";
import AdminDashboard from "./components/AdminDashboard";
import "./App.css";

export default function App() {
  const [view, setView] = useState("register");

  return (
    <div className="app-container">
      <nav className="nav-bar">
        <button
          onClick={() => setView("register")}
          className={view === "register" ? "active" : ""}
        >
          Register
        </button>
        <button
          onClick={() => setView("admin")}
          className={view === "admin" ? "active" : ""}
        >
          Admin Dashboard
        </button>
      </nav>

      <main className="main-content">
        {view === "register" ? (
          <VolunteerRegistrationForm />
        ) : (
          <AdminDashboard />
        )}
      </main>
    </div>
  );
}
