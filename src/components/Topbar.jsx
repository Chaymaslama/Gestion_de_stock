import { useState } from "react";

export default function Topbar({ pageLabel }) {
  const [search, setSearch] = useState("");

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1 className="topbar-title">{pageLabel}</h1>
        <span className="topbar-date">
          {new Date().toLocaleDateString("fr-FR", {
            weekday: "long", day: "numeric", month: "long", year: "numeric",
          })}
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
        <button className="icon-btn" aria-label="Notifications">
          <i className="ti ti-bell" aria-hidden="true" />
          <span className="notif-dot" aria-hidden="true" />
        </button>
        <button className="icon-btn" aria-label="Paramètres">
          <i className="ti ti-settings" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
