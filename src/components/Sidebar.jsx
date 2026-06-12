const NAV = [
  {
    group: "Principal",
    items: [
      { id: "dashboard", icon: "ti-layout-dashboard", label: "Vue d'ensemble" },
    ],
  },
  {
    group: "Stock & Ventes",
    items: [
      { id: "inventaire", icon: "ti-package", label: "Inventaire", badge: 3, badgeType: "danger" },
      { id: "commandes", icon: "ti-shopping-cart", label: "Commandes", badge: 5, badgeType: "warning" },
      { id: "alertes", icon: "ti-bell", label: "Alertes stock", badge: 2, badgeType: "danger" },
    ],
  },
  {
    group: "Relations",
    items: [
      { id: "fournisseurs", icon: "ti-truck", label: "Fournisseurs" },
    ],
  },
];

export default function Sidebar({ currentPage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <i className="ti ti-building-store" aria-hidden="true" />
        </div>
        <div>
          <div className="brand-name">StockOS</div>
          <div className="brand-sub">Gestion commerciale</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV.map((section) => (
          <div key={section.group}>
            <div className="nav-group-label">{section.group}</div>
            {section.items.map((item) => (
              <button
                key={item.id}
                className={`nav-item${currentPage === item.id ? " active" : ""}`}
                onClick={() => onNavigate(item.id)}
                aria-current={currentPage === item.id ? "page" : undefined}
              >
                <i className={`ti ${item.icon}`} aria-hidden="true" />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`nav-badge badge-${item.badgeType}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-row">
          <div className="user-avatar">AM</div>
          <div>
            <div className="user-name">Aziz Mansouri</div>
            <div className="user-role">Administrateur</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
