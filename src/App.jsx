import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inventaire from "./pages/Inventaire";
import Commandes from "./pages/Commandes";
import Fournisseurs from "./pages/Fournisseurs";
import Alertes from "./pages/Alertes";
import "./styles.css";

const PAGES = {
  dashboard:    { label: "Vue d'ensemble",  component: Dashboard },
  inventaire:   { label: "Inventaire",      component: Inventaire },
  commandes:    { label: "Commandes",       component: Commandes },
  fournisseurs: { label: "Fournisseurs",    component: Fournisseurs },
  alertes:      { label: "Alertes stock",   component: Alertes },
};

export default function App() {
  const [session,     setSession]     = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("dashboard");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentPage("dashboard");
  };

  if (authLoading) {
    return (
      <div className="auth-loading">
        <div className="auth-loading-inner">
          <div className="login-brand-icon">
            <i className="ti ti-building-store" aria-hidden="true" />
          </div>
          <i className="ti ti-loader-2 spin" style={{ fontSize: 24, color: "var(--text-muted)" }} aria-hidden="true" />
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Chargement…</span>
        </div>
      </div>
    );
  }

  if (!session) return <Login />;

  const PageComponent = PAGES[currentPage]?.component || Dashboard;
  const pageLabel     = PAGES[currentPage]?.label || "";

  return (
    <div className="app-layout">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="main-area">
        <Topbar pageLabel={pageLabel} userEmail={session.user.email} onLogout={handleLogout} />
        <main className="page-content">
          <PageComponent />
        </main>
      </div>
    </div>
  );
}
