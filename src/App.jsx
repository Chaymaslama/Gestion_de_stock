import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Inventaire from "./pages/Inventaire";
import Commandes from "./pages/Commandes";
import Fournisseurs from "./pages/Fournisseurs";
import Alertes from "./pages/Alertes";
import "./styles.css";

const PAGES = {
  dashboard: { label: "Vue d'ensemble", component: Dashboard },
  inventaire: { label: "Inventaire", component: Inventaire },
  commandes: { label: "Commandes", component: Commandes },
  fournisseurs: { label: "Fournisseurs", component: Fournisseurs },
  alertes: { label: "Alertes stock", component: Alertes },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const PageComponent = PAGES[currentPage]?.component || Dashboard;
  const pageLabel = PAGES[currentPage]?.label || "";

  return (
    <div className="app-layout">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="main-area">
        <Topbar pageLabel={pageLabel} />
        <main className="page-content">
          <PageComponent />
        </main>
      </div>
    </div>
  );
}
