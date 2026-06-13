import { useState, useMemo } from "react";

const STATUTS = ["Tous", "En attente", "Transit", "Livré", "Annulé"];

const COMMANDES_INIT = [
  { id: 1, ref: "C-4401", client: "Aziz Mansouri", email: "aziz@email.com", date: "2026-06-01", montant: 1240, articles: 3, statut: "Livré",     adresse: "12 rue de la République, Tunis" },
  { id: 2, ref: "C-4402", client: "Fatma Ksouri",  email: "fatma@email.com", date: "2026-06-02", montant: 380,  articles: 1, statut: "Livré",     adresse: "7 av. Habib Bourguiba, Sfax" },
  { id: 3, ref: "C-4403", client: "Nizar Hatem",   email: "nizar@email.com", date: "2026-06-03", montant: 2750, articles: 5, statut: "Transit",   adresse: "55 rue Ibn Khaldoun, Sousse" },
  { id: 4, ref: "C-4404", client: "Meriem Jrad",   email: "meriem@email.com", date: "2026-06-04", montant: 640,  articles: 2, statut: "Transit",   adresse: "3 rue de Carthage, Tunis" },
  { id: 5, ref: "C-4405", client: "Tarek Slim",    email: "tarek@email.com", date: "2026-06-05", montant: 195,  articles: 1, statut: "Annulé",    adresse: "18 av. de France, Bizerte" },
  { id: 6, ref: "C-4406", client: "Sonia Brik",    email: "sonia@email.com", date: "2026-06-06", montant: 4100, articles: 4, statut: "En attente", adresse: "9 rue du Lac, Tunis" },
  { id: 7, ref: "C-4407", client: "Karim Miled",   email: "karim@email.com", date: "2026-06-07", montant: 870,  articles: 2, statut: "Livré",     adresse: "21 av. Mohamed V, Monastir" },
  { id: 8, ref: "C-4408", client: "Lina Bouaziz",  email: "lina@email.com", date: "2026-06-08", montant: 310,  articles: 1, statut: "En attente", adresse: "6 rue Alain Savary, Tunis" },
  { id: 9, ref: "C-4409", client: "Rami Gharbi",   email: "rami@email.com", date: "2026-06-09", montant: 990,  articles: 3, statut: "Transit",   adresse: "14 rue de Marseille, Tunis" },
  { id: 10,ref: "C-4410", client: "Amira Saïd",    email: "amira@email.com", date: "2026-06-10", montant: 1580, articles: 2, statut: "Livré",     adresse: "33 av. de la Liberté, Tunis" },
  { id: 11,ref: "C-4411", client: "Youssef Ben Ali",email: "youssef@email.com",date:"2026-06-11",montant: 720,  articles: 2, statut: "En attente", adresse: "8 rue Hédi Karray, Ariana" },
  { id: 12,ref: "C-4412", client: "Hana Trabelsi", email: "hana@email.com", date: "2026-06-12", montant: 250,  articles: 1, statut: "Annulé",    adresse: "5 rue Ibn Sina, Nabeul" },
];

const DETAIL_ARTICLES = {
  "C-4401": [
    { nom: "Écran Dell 27\" 4K", ref: "PRD-001", qte: 1, prix: 420 },
    { nom: "Clavier Logitech MX Keys", ref: "PRD-006", qte: 2, prix: 120 },
  ],
  "C-4403": [
    { nom: "Laptop Lenovo ThinkPad X1", ref: "PRD-002", qte: 2, prix: 1200 },
    { nom: "Souris Logitech MX Master 3", ref: "PRD-007", qte: 1, prix: 110 },
    { nom: "Switch TP-Link 8 ports", ref: "PRD-010", qte: 2, prix: 45 },
  ],
  "C-4406": [
    { nom: "iPhone 15 Pro 256Go", ref: "PRD-003", qte: 2, prix: 1299 },
    { nom: "AirPods Pro 2e gen", ref: "PRD-011", qte: 2, prix: 299 },
  ],
};

const STATUT_CONFIG = {
  "Livré":      { cls: "s-livre",   icon: "ti-check",        color: "#3B6D11", bg: "#EAF3DE" },
  "Transit":    { cls: "s-transit", icon: "ti-truck",        color: "#3C3489", bg: "#EEEDFE" },
  "En attente": { cls: "s-attente", icon: "ti-clock",        color: "#854F0B", bg: "#FAEEDA" },
  "Annulé":     { cls: "s-annule",  icon: "ti-x",            color: "#A32D2D", bg: "#FCEBEB" },
};

function StatutBadge({ statut }) {
  const c = STATUT_CONFIG[statut] || {};
  return <span className={`cmd-badge ${c.cls}`}>{statut}</span>;
}

function ModalDetail({ commande, onClose, onStatutChange }) {
  const articles = DETAIL_ARTICLES[commande.ref] || [];
  const cfg = STATUT_CONFIG[commande.statut] || {};
  const totalCalc = articles.length
    ? articles.reduce((s, a) => s + a.prix * a.qte, 0)
    : commande.montant;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal--lg">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Commande {commande.ref}</h2>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
              {new Date(commande.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <StatutBadge statut={commande.statut} />
            <button className="modal-close" onClick={onClose} aria-label="Fermer">
              <i className="ti ti-x" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="modal-body">
          {/* Client */}
          <div className="detail-section">
            <div className="detail-section-title">
              <i className="ti ti-user" aria-hidden="true" /> Client
            </div>
            <div className="detail-grid">
              <div><span className="detail-lbl">Nom</span><span className="detail-val">{commande.client}</span></div>
              <div><span className="detail-lbl">Email</span><span className="detail-val">{commande.email}</span></div>
              <div style={{ gridColumn: "span 2" }}>
                <span className="detail-lbl">Adresse</span>
                <span className="detail-val">{commande.adresse}</span>
              </div>
            </div>
          </div>

          {/* Articles */}
          <div className="detail-section">
            <div className="detail-section-title">
              <i className="ti ti-package" aria-hidden="true" /> Articles ({commande.articles})
            </div>
            {articles.length > 0 ? (
              <table className="detail-table">
                <thead>
                  <tr>
                    <th>Produit</th>
                    <th>Réf.</th>
                    <th style={{ textAlign: "right" }}>Qté</th>
                    <th style={{ textAlign: "right" }}>Prix unit.</th>
                    <th style={{ textAlign: "right" }}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map((a, i) => (
                    <tr key={i}>
                      <td>{a.nom}</td>
                      <td><span className="ref-tag">{a.ref}</span></td>
                      <td style={{ textAlign: "right" }}>{a.qte}</td>
                      <td style={{ textAlign: "right" }}>{a.prix.toLocaleString("fr-FR")} DT</td>
                      <td style={{ textAlign: "right", fontWeight: 600 }}>{(a.prix * a.qte).toLocaleString("fr-FR")} DT</td>
                    </tr>
                  ))}
                  <tr className="detail-total-row">
                    <td colSpan={4} style={{ textAlign: "right", fontWeight: 600 }}>Total</td>
                    <td style={{ textAlign: "right", fontWeight: 700, color: "var(--accent)" }}>
                      {totalCalc.toLocaleString("fr-FR")} DT
                    </td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <div className="detail-no-articles">
                <span>{commande.articles} article(s) — {commande.montant.toLocaleString("fr-FR")} DT</span>
              </div>
            )}
          </div>

          {/* Changer statut */}
          {commande.statut !== "Livré" && commande.statut !== "Annulé" && (
            <div className="detail-section">
              <div className="detail-section-title">
                <i className="ti ti-refresh" aria-hidden="true" /> Changer le statut
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {STATUTS.filter((s) => s !== "Tous" && s !== commande.statut).map((s) => {
                  const c = STATUT_CONFIG[s];
                  return (
                    <button
                      key={s}
                      className="statut-change-btn"
                      style={{ "--btn-color": c.color, "--btn-bg": c.bg }}
                      onClick={() => { onStatutChange(commande.id, s); onClose(); }}
                    >
                      <i className={`ti ${c.icon}`} aria-hidden="true" />
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Fermer</button>
        </div>
      </div>
    </div>
  );
}

export default function Commandes() {
  const [commandes, setCommandes] = useState(COMMANDES_INIT);
  const [statut, setStatut] = useState("Tous");
  const [recherche, setRecherche] = useState("");
  const [detail, setDetail] = useState(null);

  const filtrees = useMemo(() => {
    return commandes.filter((c) => {
      const matchS = statut === "Tous" || c.statut === statut;
      const q = recherche.toLowerCase();
      const matchQ = !q || c.client.toLowerCase().includes(q) || c.ref.toLowerCase().includes(q);
      return matchS && matchQ;
    });
  }, [commandes, statut, recherche]);

  const handleStatutChange = (id, nouveauStatut) => {
    setCommandes((prev) => prev.map((c) => c.id === id ? { ...c, statut: nouveauStatut } : c));
  };

  const stats = useMemo(() => ({
    total: commandes.length,
    enAttente: commandes.filter((c) => c.statut === "En attente").length,
    transit: commandes.filter((c) => c.statut === "Transit").length,
    livre: commandes.filter((c) => c.statut === "Livré").length,
    ca: commandes.filter((c) => c.statut !== "Annulé").reduce((s, c) => s + c.montant, 0),
  }), [commandes]);

  return (
    <div className="commandes">

      {/* Stats */}
      <div className="cmd-stats-grid">
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#EEEDFE", color: "#3C3489" }}>
            <i className="ti ti-list" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{stats.total}</div>
            <div className="cmd-stat-lbl">Total commandes</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#FAEEDA", color: "#854F0B" }}>
            <i className="ti ti-clock" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{stats.enAttente}</div>
            <div className="cmd-stat-lbl">En attente</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#EEEDFE", color: "#3C3489" }}>
            <i className="ti ti-truck" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{stats.transit}</div>
            <div className="cmd-stat-lbl">En transit</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#EAF3DE", color: "#3B6D11" }}>
            <i className="ti ti-check" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{stats.livre}</div>
            <div className="cmd-stat-lbl">Livrées</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#E1F5EE", color: "#0F6E56" }}>
            <i className="ti ti-cash" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{stats.ca.toLocaleString("fr-FR")} DT</div>
            <div className="cmd-stat-lbl">CA total</div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="inv-toolbar">
        <div className="inv-filters">
          <div className="search-box">
            <i className="ti ti-search" aria-hidden="true" />
            <input
              type="search"
              placeholder="Rechercher client ou référence…"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              aria-label="Rechercher une commande"
            />
          </div>
          <div className="cat-tabs">
            {STATUTS.map((s) => (
              <button
                key={s}
                className={`cat-tab${statut === s ? " active" : ""}`}
                onClick={() => setStatut(s)}
              >
                {s}
                {s !== "Tous" && (
                  <span className="tab-count">
                    {commandes.filter((c) => c.statut === s).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card table-card">
        <div className="table-wrap">
          <table className="inv-table">
            <thead>
              <tr>
                <th>Référence</th>
                <th>Client</th>
                <th>Date</th>
                <th style={{ textAlign: "right" }}>Articles</th>
                <th style={{ textAlign: "right" }}>Montant</th>
                <th>Statut</th>
                <th style={{ textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtrees.length === 0 ? (
                <tr>
                  <td colSpan={7} className="table-empty">
                    <i className="ti ti-search-off" aria-hidden="true" />
                    <span>Aucune commande trouvée</span>
                  </td>
                </tr>
              ) : (
                filtrees.map((c) => {
                  const cfg = STATUT_CONFIG[c.statut] || {};
                  return (
                    <tr key={c.id}>
                      <td><span className="ref-tag">{c.ref}</span></td>
                      <td>
                        <div className="client-cell">
                          <div className="client-avatar" style={{ background: cfg.bg, color: cfg.color }}>
                            {c.client.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                          </div>
                          <div>
                            <div style={{ fontWeight: 500 }}>{c.client}</div>
                            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: "var(--text-secondary)" }}>
                        {new Date(c.date).toLocaleDateString("fr-FR")}
                      </td>
                      <td style={{ textAlign: "right" }}>{c.articles}</td>
                      <td style={{ textAlign: "right", fontWeight: 600 }}>
                        {c.montant.toLocaleString("fr-FR")} DT
                      </td>
                      <td><StatutBadge statut={c.statut} /></td>
                      <td style={{ textAlign: "center" }}>
                        <button
                          className="action-btn action-btn--edit"
                          onClick={() => setDetail(c)}
                          aria-label={`Voir détail ${c.ref}`}
                          title="Voir le détail"
                        >
                          <i className="ti ti-eye" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {detail && (
        <ModalDetail
          commande={detail}
          onClose={() => setDetail(null)}
          onStatutChange={handleStatutChange}
        />
      )}
    </div>
  );
}
