import { useState, useMemo } from "react";

const ALERTES_INIT = [
  { id: 1, produit: "Processeur i7-13700",    ref: "PRD-008", categorie: "Informatique", stock: 2,  seuil: 10, type: "rupture",  date: "2026-06-13 08:14", lu: false },
  { id: 2, produit: "Sony WH-1000XM5",        ref: "PRD-005", categorie: "Audio",        stock: 1,  seuil: 5,  type: "rupture",  date: "2026-06-13 07:50", lu: false },
  { id: 3, produit: "Cartouche HP 305XL",     ref: "PRD-009", categorie: "Bureau",       stock: 11, seuil: 20, type: "faible",   date: "2026-06-12 16:30", lu: false },
  { id: 4, produit: "Samsung Galaxy A54",     ref: "PRD-004", categorie: "Téléphonie",   stock: 9,  seuil: 15, type: "faible",   date: "2026-06-12 14:10", lu: true  },
  { id: 5, produit: "Routeur WiFi 6 ASUS",   ref: "PRD-012", categorie: "Réseau",       stock: 4,  seuil: 5,  type: "faible",   date: "2026-06-11 10:00", lu: true  },
  { id: 6, produit: "iPhone 15 Pro 256Go",   ref: "PRD-003", categorie: "Téléphonie",   stock: 7,  seuil: 5,  type: "faible",   date: "2026-06-10 09:22", lu: true  },
];

const REGLES_INIT = [
  { id: 1, nom: "Rupture critique",   seuil: 5,  type: "rupture", categorie: "Tous",         actif: true  },
  { id: 2, nom: "Stock faible bureau",seuil: 20, type: "faible",  categorie: "Bureau",       actif: true  },
  { id: 3, nom: "Faible téléphonie",  seuil: 10, type: "faible",  categorie: "Téléphonie",   actif: true  },
  { id: 4, nom: "Audio minimal",      seuil: 5,  type: "faible",  categorie: "Audio",        actif: false },
];

const TYPE_CONFIG = {
  rupture: { cls: "badge-danger",  icon: "ti-alert-circle",   label: "Rupture",    color: "#A32D2D", bg: "#FCEBEB" },
  faible:  { cls: "badge-warning", icon: "ti-alert-triangle", label: "Stock faible", color: "#854F0B", bg: "#FAEEDA" },
};

function ModalRegle({ regle, onClose, onSave }) {
  const CATEGORIES = ["Tous", "Informatique", "Téléphonie", "Audio", "Bureau", "Réseau"];
  const [form, setForm] = useState(regle || { nom: "", seuil: "", type: "faible", categorie: "Tous", actif: true });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{regle ? "Modifier la règle" : "Nouvelle règle d'alerte"}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fermer"><i className="ti ti-x" /></button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label>Nom de la règle</label>
            <input value={form.nom} onChange={(e) => set("nom", e.target.value)} placeholder="Ex: Rupture critique" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Type d'alerte</label>
              <select value={form.type} onChange={(e) => set("type", e.target.value)}>
                <option value="rupture">Rupture</option>
                <option value="faible">Stock faible</option>
              </select>
            </div>
            <div className="form-group">
              <label>Seuil (unités)</label>
              <input type="number" min="1" value={form.seuil} onChange={(e) => set("seuil", e.target.value)} placeholder="10" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Catégorie</label>
              <select value={form.categorie} onChange={(e) => set("categorie", e.target.value)}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ justifyContent: "flex-end" }}>
              <label>Statut</label>
              <div className="toggle-row">
                <button type="button" className={`toggle-btn ${form.actif ? "toggle-on" : ""}`} onClick={() => set("actif", !form.actif)}>
                  <span className="toggle-thumb" />
                </button>
                <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{form.actif ? "Actif" : "Inactif"}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Annuler</button>
          <button className="btn-primary" onClick={() => { onSave({ ...form, seuil: Number(form.seuil) }); onClose(); }}>
            <i className="ti ti-check" aria-hidden="true" /> {regle ? "Enregistrer" : "Créer"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Alertes() {
  const [alertes, setAlertes]   = useState(ALERTES_INIT);
  const [regles, setRegles]     = useState(REGLES_INIT);
  const [filtre, setFiltre]     = useState("Tous");
  const [onglet, setOnglet]     = useState("alertes");
  const [modal, setModal]       = useState(null);

  const alertesFiltrees = useMemo(() => {
    if (filtre === "Tous") return alertes;
    if (filtre === "Non lues") return alertes.filter((a) => !a.lu);
    return alertes.filter((a) => a.type === filtre.toLowerCase());
  }, [alertes, filtre]);

  const marquerLu = (id) => setAlertes((prev) => prev.map((a) => a.id === id ? { ...a, lu: true } : a));
  const supprimerAlerte = (id) => setAlertes((prev) => prev.filter((a) => a.id !== id));
  const toutMarquerLu = () => setAlertes((prev) => prev.map((a) => ({ ...a, lu: true })));

  const toggleRegle = (id) => setRegles((prev) => prev.map((r) => r.id === id ? { ...r, actif: !r.actif } : r));
  const supprimerRegle = (id) => setRegles((prev) => prev.filter((r) => r.id !== id));
  const saveRegle = (form) => {
    if (modal?.data) {
      setRegles((prev) => prev.map((r) => r.id === modal.data.id ? { ...r, ...form } : r));
    } else {
      const newId = Math.max(...regles.map((r) => r.id)) + 1;
      setRegles((prev) => [...prev, { ...form, id: newId }]);
    }
  };

  const nonLues = alertes.filter((a) => !a.lu).length;

  return (
    <div className="alertes">

      {/* Stats */}
      <div className="cmd-stats-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#FCEBEB", color: "#A32D2D" }}>
            <i className="ti ti-alert-circle" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{alertes.filter((a) => a.type === "rupture").length}</div>
            <div className="cmd-stat-lbl">Ruptures</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#FAEEDA", color: "#854F0B" }}>
            <i className="ti ti-alert-triangle" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{alertes.filter((a) => a.type === "faible").length}</div>
            <div className="cmd-stat-lbl">Stocks faibles</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#EEEDFE", color: "#3C3489" }}>
            <i className="ti ti-bell" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val" style={{ color: nonLues > 0 ? "#A32D2D" : "var(--text-primary)" }}>{nonLues}</div>
            <div className="cmd-stat-lbl">Non lues</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#EAF3DE", color: "#3B6D11" }}>
            <i className="ti ti-settings" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{regles.filter((r) => r.actif).length}</div>
            <div className="cmd-stat-lbl">Règles actives</div>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="alerte-tabs">
        <button className={`alerte-tab${onglet === "alertes" ? " active" : ""}`} onClick={() => setOnglet("alertes")}>
          <i className="ti ti-bell" aria-hidden="true" /> Alertes
          {nonLues > 0 && <span className="tab-notif">{nonLues}</span>}
        </button>
        <button className={`alerte-tab${onglet === "regles" ? " active" : ""}`} onClick={() => setOnglet("regles")}>
          <i className="ti ti-settings" aria-hidden="true" /> Règles d'alerte
        </button>
      </div>

      {onglet === "alertes" && (
        <>
          <div className="inv-toolbar">
            <div className="cat-tabs">
              {["Tous", "Non lues", "Rupture", "Faible"].map((f) => (
                <button key={f} className={`cat-tab${filtre === f ? " active" : ""}`} onClick={() => setFiltre(f)}>{f}</button>
              ))}
            </div>
            {nonLues > 0 && (
              <button className="btn-secondary" onClick={toutMarquerLu}>
                <i className="ti ti-checks" aria-hidden="true" /> Tout marquer lu
              </button>
            )}
          </div>

          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {alertesFiltrees.length === 0 ? (
              <div className="empty-state" style={{ padding: "48px 0" }}>
                <i className="ti ti-bell-off" aria-hidden="true" />
                <p>Aucune alerte</p>
              </div>
            ) : (
              alertesFiltrees.map((a) => {
                const cfg = TYPE_CONFIG[a.type];
                return (
                  <div key={a.id} className={`alerte-ligne ${!a.lu ? "alerte-non-lue" : ""}`}>
                    <div className="alerte-ligne-icon" style={{ background: cfg.bg, color: cfg.color }}>
                      <i className={`ti ${cfg.icon}`} aria-hidden="true" />
                    </div>
                    <div className="alerte-ligne-body">
                      <div className="alerte-ligne-titre">
                        {a.produit}
                        {!a.lu && <span className="lu-dot" aria-label="Non lue" />}
                      </div>
                      <div className="alerte-ligne-meta">
                        <span className="ref-tag">{a.ref}</span>
                        <span className="cat-pill">{a.categorie}</span>
                        <span>Stock : <strong style={{ color: cfg.color }}>{a.stock}</strong> / seuil : {a.seuil}</span>
                      </div>
                    </div>
                    <div className="alerte-ligne-right">
                      <span className={`cmd-badge ${cfg.cls}`}>{cfg.label}</span>
                      <span className="alerte-date">{a.date}</span>
                    </div>
                    <div className="alerte-ligne-actions">
                      {!a.lu && (
                        <button className="action-btn" onClick={() => marquerLu(a.id)} title="Marquer comme lu" aria-label="Marquer comme lu">
                          <i className="ti ti-check" aria-hidden="true" />
                        </button>
                      )}
                      <button className="action-btn action-btn--delete" onClick={() => supprimerAlerte(a.id)} title="Supprimer" aria-label="Supprimer l'alerte">
                        <i className="ti ti-trash" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}

      {onglet === "regles" && (
        <>
          <div className="inv-toolbar">
            <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{regles.length} règle(s) configurée(s)</span>
            <button className="btn-primary" onClick={() => setModal({ data: null })}>
              <i className="ti ti-plus" aria-hidden="true" /> Nouvelle règle
            </button>
          </div>

          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {regles.map((r) => (
              <div key={r.id} className="regle-ligne">
                <div className={`regle-type-dot ${r.type === "rupture" ? "dot-danger" : "dot-warning"}`} />
                <div className="regle-info">
                  <div className="regle-nom">{r.nom}</div>
                  <div className="regle-meta">
                    <span className="cat-pill">{r.categorie}</span>
                    <span className={`cmd-badge ${TYPE_CONFIG[r.type].cls}`}>{TYPE_CONFIG[r.type].label}</span>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Seuil : {r.seuil} unités</span>
                  </div>
                </div>
                <div className="regle-actions">
                  <button type="button" className={`toggle-btn ${r.actif ? "toggle-on" : ""}`} onClick={() => toggleRegle(r.id)} aria-label={r.actif ? "Désactiver" : "Activer"}>
                    <span className="toggle-thumb" />
                  </button>
                  <button className="action-btn action-btn--edit" onClick={() => setModal({ data: r })} aria-label="Modifier">
                    <i className="ti ti-edit" aria-hidden="true" />
                  </button>
                  <button className="action-btn action-btn--delete" onClick={() => supprimerRegle(r.id)} aria-label="Supprimer">
                    <i className="ti ti-trash" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {modal !== null && (
        <ModalRegle
          regle={modal.data}
          onClose={() => setModal(null)}
          onSave={saveRegle}
        />
      )}
    </div>
  );
}
