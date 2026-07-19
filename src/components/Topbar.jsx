import { useState } from "react";

export default function Topbar({ pageLabel, userEmail, onLogout }) {
  const [search, setSearch] = useState("");
  const [menu,   setMenu]   = useState(false);

  const initials = userEmail
    ? userEmail.split("@")[0].slice(0, 2).toUpperCase()
    : "??";

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1 className="topbar-title">{pageLabel}</h1>
        <span className="topbar-date">
          {new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </span>
      </div>
      <div className="topbar-right">
        <div className="search-box">
          <i className="ti ti-search" aria-hidden="true" />
          <input
            type="search"
            placeholder="Rechercher..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Rechercher"
          />
        </div>

        <div className="user-menu-wrap">
          <button
            className="user-menu-btn"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-label="Menu utilisateur"
          >
            <div className="topbar-avatar">{initials}</div>
            <span className="topbar-email">{userEmail}</span>
            <i className="ti ti-chevron-down" aria-hidden="true" style={{ fontSize: 13, color: "var(--text-muted)" }} />
          </button>

          {menu && (
            <>
              <div className="menu-backdrop" onClick={() => setMenu(false)} />
              <div className="user-dropdown">
                <div className="dropdown-user-info">
                  <div className="topbar-avatar">{initials}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>{userEmail}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Administrateur</div>
                  </div>
                </div>
                <div className="dropdown-sep" />
                <button className="dropdown-item dropdown-item--danger" onClick={() => { setMenu(false); onLogout(); }}>
                  <i className="ti ti-logout" aria-hidden="true" /> Se déconnecter
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
