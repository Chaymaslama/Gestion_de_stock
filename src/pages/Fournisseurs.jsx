import { useState, useMemo } from "react";

const FOURNISSEURS_INIT = [
  { id: 1, nom: "TechNord SARL",     contact: "Mohamed Ben Salah", email: "contact@technord.tn",   tel: "+216 71 234 567", categorie: "Informatique", delai: 14, note: 4.8, commandes: 38, actif: true,  adresse: "Zone Industrielle La Charguia, Tunis" },
  { id: 2, nom: "SupplyLine Co.",    contact: "Sara Hammami",      email: "sara@supplyline.tn",    tel: "+216 74 345 678", categorie: "Bureau",        delai: 7,  note: 4.5, commandes: 22, actif: true,  adresse: "Av. Habib Bourguiba, Sfax" },
  { id: 3, nom: "MobilTech Biz",    contact: "Amine Dridi",       email: "amine@mobiltech.tn",    tel: "+216 73 456 789", categorie: "Téléphonie",   delai: 21, note: 3.9, commandes: 15, actif: true,  adresse: "Rue Ibn Khaldoun, Sousse" },
  { id: 4, nom: "AudioVision Pro",  contact: "Leila Chaouachi",   email: "leila@audiovision.tn",  tel: "+216 72 567 890", categorie: "Audio",         delai: 10, note: 4.2, commandes: 11, actif: true,  adresse: "Rue de la Liberté, Monastir" },
  { id: 5, nom: "NetSystems TN",    contact: "Tarek Oueslati",    email: "tarek@netsystems.tn",   tel: "+216 71 678 901", categorie: "Réseau",        delai: 12, note: 4.0, commandes: 8,  actif: false, adresse: "Rue Hédi Karray, Ariana" },
  { id: 6, nom: "GlobalTech Dist.", contact: "Nadia Ferchichi",   email: "nadia@globaltech.tn",   tel: "+216 75 789 012", categorie: "Informatique", delai: 18, note: 3.7, commandes: 5,  actif: false, adresse: "Route de Bizerte, Bizerte" },
];

const CATEGORIES = ["Tous", "Informatique", "Téléphonie", "Audio", "Bureau", "Réseau"];
const FORM_VIDE = { nom: "", contact: "", email: "", tel: "", categorie: "Informatique", delai: "", note: "", adresse: "", actif: true };

function Etoiles({ note }) {
  return (
    <span className="etoiles" aria-label={`Note ${note} sur 5`}>
      {[1,2,3,4,5].map((i) => (
        <i key={i} className={`ti ${i <= Math.round(note) ? "ti-star-filled" : "ti-star"}`} aria-hidden="true" />
      ))}
      <span className="etoiles-val">{note.toFixed(1)}</span>
    </span>
  );
}

function DelaiIndicator({ delai }) {
  const color = delai <= 7 ? "#3B6D11" : delai <= 14 ? "#854F0B" : "#A32D2D";
  const bg    = delai <= 7 ? "#EAF3DE"  : delai <= 14 ? "#FAEEDA"  : "#FCEBEB";
  return (
    <span className="delai-badge" style={{ color, background: bg }}>
      <i className="ti ti-clock" aria-hidden="true" /> {delai}j
    </span>
  );
}

function ModalFournisseur({ fournisseur, onClose, onSave }) {
  const [form, setForm] = useState(fournisseur || FORM_VIDE);
  const [errors, setErrors] = useState({});
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.nom.trim())     e.nom     = "Requis";
    if (!form.contact.trim()) e.contact = "Requis";
    if (!form.email.trim())   e.email   = "Requis";
    if (!form.delai || isNaN(form.delai)) e.delai = "Invalide";
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSave({ ...form, delai: Number(form.delai), note: form.note ? Number(form.note) : 4.0 });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal--lg">
        <div className="modal-header">
          <h2 className="modal-title">{fournisseur ? "Modifier le fournisseur" : "Ajouter un fournisseur"}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fermer"><i className="ti ti-x" /></button>
        </div>
        <div className="modal-body">
          <div className="form-row">
            <div className="form-group">
              <label>Nom de l'entreprise</label>
              <input value={form.nom} onChange={(e) => set("nom", e.target.value)} placeholder="Nom SARL" />
              {errors.nom && <span className="form-error">{errors.nom}</span>}
            </div>
            <div className="form-group">
              <label>Catégorie</label>
              <select value={form.categorie} onChange={(e) => set("categorie", e.target.value)}>
                {CATEGORIES.filter((c) => c !== "Tous").map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Contact principal</label>
              <input value={form.contact} onChange={(e) => set("contact", e.target.value)} placeholder="Prénom Nom" />
              {errors.contact && <span className="form-error">{errors.contact}</span>}
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="email@exemple.com" />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Téléphone</label>
              <input value={form.tel} onChange={(e) => set("tel", e.target.value)} placeholder="+216 XX XXX XXX" />
            </div>
            <div className="form-group">
              <label>Délai livraison (jours)</label>
              <input type="number" min="1" value={form.delai} onChange={(e) => set("delai", e.target.value)} placeholder="7" />
              {errors.delai && <span className="form-error">{errors.delai}</span>}
            </div>
          </div>
          <div className="form-group">
            <label>Adresse</label>
            <input value={form.adresse} onChange={(e) => set("adresse", e.target.value)} placeholder="Adresse complète" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Note (sur 5)</label>
              <input type="number" min="0" max="5" step="0.1" value={form.note} onChange={(e) => set("note", e.target.value)} placeholder="4.0" />
            </div>
            <div className="form-group" style={{ justifyContent: "center" }}>
              <label>Statut</label>
              <div className="toggle-row">
                <button
                  type="button"
                  className={`toggle-btn ${form.actif ? "toggle-on" : ""}`}
                  onClick={() => set("actif", !form.actif)}
                >
                  <span className="toggle-thumb" />
                </button>
                <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                  {form.actif ? "Actif" : "Inactif"}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Annuler</button>
          <button className="btn-primary" onClick={handleSave}>
            <i className="ti ti-check" aria-hidden="true" />
            {fournisseur ? "Enregistrer" : "Ajouter"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ModalDetail({ fournisseur, onClose, onEdit }) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal--lg">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{fournisseur.nom}</h2>
            <span className={`actif-badge ${fournisseur.actif ? "actif-on" : "actif-off"}`}>
              {fournisseur.actif ? "Actif" : "Inactif"}
            </span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn-secondary" onClick={onEdit} style={{ padding: "6px 12px" }}>
              <i className="ti ti-edit" aria-hidden="true" /> Modifier
            </button>
            <button className="modal-close" onClick={onClose} aria-label="Fermer"><i className="ti ti-x" /></button>
          </div>
        </div>
        <div className="modal-body">
          <div className="detail-section">
            <div className="detail-section-title"><i className="ti ti-building" aria-hidden="true" /> Informations</div>
            <div className="detail-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div><span className="detail-lbl">Contact</span><span className="detail-val">{fournisseur.contact}</span></div>
              <div><span className="detail-lbl">Catégorie</span><span className="detail-val">{fournisseur.categorie}</span></div>
              <div><span className="detail-lbl">Email</span><span className="detail-val">{fournisseur.email}</span></div>
              <div><span className="detail-lbl">Téléphone</span><span className="detail-val">{fournisseur.tel}</span></div>
              <div style={{ gridColumn: "span 2" }}>
                <span className="detail-lbl">Adresse</span>
                <span className="detail-val">{fournisseur.adresse || "—"}</span>
              </div>
            </div>
          </div>
          <div className="detail-section">
            <div className="detail-section-title"><i className="ti ti-chart-bar" aria-hidden="true" /> Performance</div>
            <div className="perf-grid">
              <div className="perf-card">
                <div className="perf-icon" style={{ background: "#EEEDFE", color: "#3C3489" }}>
                  <i className="ti ti-shopping-cart" aria-hidden="true" />
                </div>
                <div className="perf-val">{fournisseur.commandes}</div>
                <div className="perf-lbl">Commandes passées</div>
              </div>
              <div className="perf-card">
                <div className="perf-icon" style={{ background: "#FAEEDA", color: "#854F0B" }}>
                  <i className="ti ti-clock" aria-hidden="true" />
                </div>
                <div className="perf-val">{fournisseur.delai} jours</div>
                <div className="perf-lbl">Délai de livraison</div>
              </div>
              <div className="perf-card">
                <div className="perf-icon" style={{ background: "#EAF3DE", color: "#3B6D11" }}>
                  <i className="ti ti-star-filled" aria-hidden="true" />
                </div>
                <div className="perf-val">{fournisseur.note.toFixed(1)} / 5</div>
                <div className="perf-lbl">Note satisfaction</div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Fermer</button>
        </div>
      </div>
    </div>
  );
}

export default function Fournisseurs() {
  const [fournisseurs, setFournisseurs] = useState(FOURNISSEURS_INIT);
  const [categorie, setCategorie] = useState("Tous");
  const [recherche, setRecherche] = useState("");
  const [modal, setModal] = useState(null);

  const filtres = useMemo(() => {
    return fournisseurs.filter((f) => {
      const matchCat = categorie === "Tous" || f.categorie === categorie;
      const q = recherche.toLowerCase();
      const matchQ = !q || f.nom.toLowerCase().includes(q) || f.contact.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [fournisseurs, categorie, recherche]);

  const handleSave = (form) => {
    if (modal.type === "edit") {
      setFournisseurs((prev) => prev.map((f) => f.id === modal.data.id ? { ...f, ...form } : f));
    } else {
      const newId = Math.max(...fournisseurs.map((f) => f.id)) + 1;
      setFournisseurs((prev) => [...prev, { ...form, id: newId, commandes: 0 }]);
    }
    setModal(null);
  };

  const actifs   = fournisseurs.filter((f) => f.actif).length;
  const meilleureNote = Math.max(...fournisseurs.map((f) => f.note));
  const delaiMoyen = Math.round(fournisseurs.reduce((s, f) => s + f.delai, 0) / fournisseurs.length);

  return (
    <div className="fournisseurs">

      {/* Stats */}
      <div className="cmd-stats-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#EEEDFE", color: "#3C3489" }}>
            <i className="ti ti-building" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{fournisseurs.length}</div>
            <div className="cmd-stat-lbl">Fournisseurs</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#EAF3DE", color: "#3B6D11" }}>
            <i className="ti ti-check" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{actifs}</div>
            <div className="cmd-stat-lbl">Actifs</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#FAEEDA", color: "#854F0B" }}>
            <i className="ti ti-clock" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{delaiMoyen} jours</div>
            <div className="cmd-stat-lbl">Délai moyen</div>
          </div>
        </div>
        <div className="cmd-stat-card">
          <div className="cmd-stat-icon" style={{ background: "#E1F5EE", color: "#0F6E56" }}>
            <i className="ti ti-star-filled" aria-hidden="true" />
          </div>
          <div>
            <div className="cmd-stat-val">{meilleureNote.toFixed(1)} / 5</div>
            <div className="cmd-stat-lbl">Meilleure note</div>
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
              placeholder="Rechercher fournisseur ou contact…"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              aria-label="Rechercher"
            />
          </div>
          <div className="cat-tabs">
            {CATEGORIES.map((c) => (
              <button key={c} className={`cat-tab${categorie === c ? " active" : ""}`} onClick={() => setCategorie(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <button className="btn-primary" onClick={() => setModal({ type: "add", data: null })}>
          <i className="ti ti-plus" aria-hidden="true" /> Nouveau fournisseur
        </button>
      </div>

      {/* Grille de cartes */}
      <div className="fournisseur-grid">
        {filtres.length === 0 ? (
          <div className="empty-state">
            <i className="ti ti-search-off" aria-hidden="true" />
            <p>Aucun fournisseur trouvé</p>
          </div>
        ) : (
          filtres.map((f) => (
            <div key={f.id} className={`fournisseur-card ${!f.actif ? "card-inactive" : ""}`}>
              <div className="fournisseur-card-header">
                <div className="f-avatar">{f.nom.slice(0, 2).toUpperCase()}</div>
                <div className="f-header-info">
                  <div className="f-nom">{f.nom}</div>
                  <span className={`actif-badge ${f.actif ? "actif-on" : "actif-off"}`}>
                    {f.actif ? "Actif" : "Inactif"}
                  </span>
                </div>
                <span className="cat-pill">{f.categorie}</span>
              </div>

              <div className="f-contact-row">
                <i className="ti ti-user" aria-hidden="true" />
                <span>{f.contact}</span>
              </div>
              <div className="f-contact-row">
                <i className="ti ti-mail" aria-hidden="true" />
                <span>{f.email}</span>
              </div>
              <div className="f-contact-row">
                <i className="ti ti-phone" aria-hidden="true" />
                <span>{f.tel}</span>
              </div>

              <div className="f-metrics">
                <div className="f-metric">
                  <DelaiIndicator delai={f.delai} />
                  <span className="f-metric-lbl">Délai</span>
                </div>
                <div className="f-metric">
                  <span className="f-cmd-count">{f.commandes}</span>
                  <span className="f-metric-lbl">Commandes</span>
                </div>
                <div className="f-metric">
                  <Etoiles note={f.note} />
                </div>
              </div>

              <div className="f-actions">
                <button
                  className="f-action-btn"
                  onClick={() => setModal({ type: "detail", data: f })}
                  aria-label={`Voir détail ${f.nom}`}
                >
                  <i className="ti ti-eye" aria-hidden="true" /> Détail
                </button>
                <button
                  className="f-action-btn f-action-btn--edit"
                  onClick={() => setModal({ type: "edit", data: f })}
                  aria-label={`Modifier ${f.nom}`}
                >
                  <i className="ti ti-edit" aria-hidden="true" /> Modifier
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {modal?.type === "detail" && (
        <ModalDetail
          fournisseur={modal.data}
          onClose={() => setModal(null)}
          onEdit={() => setModal({ type: "edit", data: modal.data })}
        />
      )}
      {(modal?.type === "add" || modal?.type === "edit") && (
        <ModalFournisseur
          fournisseur={modal.type === "edit" ? modal.data : null}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
