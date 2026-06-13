import { useState, useMemo } from "react";

const CATEGORIES = ["Tous", "Informatique", "Téléphonie", "Audio", "Bureau", "Réseau"];

const PRODUITS_INIT = [
  { id: 1, ref: "PRD-001", nom: "Écran Dell 27\" 4K", categorie: "Informatique", prix: 420, stock: 38, seuil: 10, fournisseur: "TechNord SARL" },
  { id: 2, ref: "PRD-002", nom: "Laptop Lenovo ThinkPad X1", categorie: "Informatique", prix: 1200, stock: 12, seuil: 5, fournisseur: "TechNord SARL" },
  { id: 3, ref: "PRD-003", nom: "iPhone 15 Pro 256Go", categorie: "Téléphonie", prix: 1299, stock: 7, seuil: 5, fournisseur: "MobilTech Biz" },
  { id: 4, ref: "PRD-004", nom: "Samsung Galaxy A54", categorie: "Téléphonie", prix: 400, stock: 9, seuil: 15, fournisseur: "MobilTech Biz" },
  { id: 5, ref: "PRD-005", nom: "Sony WH-1000XM5", categorie: "Audio", prix: 380, stock: 1, seuil: 5, fournisseur: "AudioVision Pro" },
  { id: 6, ref: "PRD-006", nom: "Clavier Logitech MX Keys", categorie: "Bureau", prix: 120, stock: 55, seuil: 15, fournisseur: "SupplyLine Co." },
  { id: 7, ref: "PRD-007", nom: "Souris Logitech MX Master 3", categorie: "Bureau", prix: 110, stock: 42, seuil: 10, fournisseur: "SupplyLine Co." },
  { id: 8, ref: "PRD-008", nom: "Processeur i7-13700", categorie: "Informatique", prix: 380, stock: 2, seuil: 10, fournisseur: "TechNord SARL" },
  { id: 9, ref: "PRD-009", nom: "Cartouche HP 305XL", categorie: "Bureau", prix: 28, stock: 11, seuil: 20, fournisseur: "SupplyLine Co." },
  { id: 10, ref: "PRD-010", nom: "Switch TP-Link 8 ports", categorie: "Réseau", prix: 45, stock: 24, seuil: 8, fournisseur: "TechNord SARL" },
  { id: 11, ref: "PRD-011", nom: "AirPods Pro 2e gen", categorie: "Audio", prix: 299, stock: 18, seuil: 5, fournisseur: "AudioVision Pro" },
  { id: 12, ref: "PRD-012", nom: "Routeur WiFi 6 ASUS", categorie: "Réseau", prix: 189, stock: 15, seuil: 5, fournisseur: "TechNord SARL" },
];

const FORM_VIDE = { ref: "", nom: "", categorie: "Informatique", prix: "", stock: "", seuil: "", fournisseur: "" };

function getStatut(stock, seuil) {
  if (stock === 0) return "epuise";
  if (stock <= seuil) return stock <= seuil / 2 ? "rupture" : "faible";
  return "ok";
}

function StatutBadge({ stock, seuil }) {
  const s = getStatut(stock, seuil);
  const map = {
    epuise: { label: "Épuisé", cls: "badge-danger" },
    rupture: { label: "Rupture", cls: "badge-danger" },
    faible: { label: "Faible", cls: "badge-warning" },
    ok: { label: "OK", cls: "badge-ok" },
  };
  return <span className={`statut-badge ${map[s].cls}`}>{map[s].label}</span>;
}

function Modal({ produit, onClose, onSave }) {
  const [form, setForm] = useState(produit || FORM_VIDE);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.ref.trim()) e.ref = "Requis";
    if (!form.nom.trim()) e.nom = "Requis";
    if (!form.prix || isNaN(form.prix) || Number(form.prix) <= 0) e.prix = "Prix invalide";
    if (form.stock === "" || isNaN(form.stock) || Number(form.stock) < 0) e.stock = "Stock invalide";
    if (!form.seuil || isNaN(form.seuil) || Number(form.seuil) <= 0) e.seuil = "Seuil invalide";
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSave({ ...form, prix: Number(form.prix), stock: Number(form.stock), seuil: Number(form.seuil) });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{produit ? "Modifier le produit" : "Ajouter un produit"}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fermer">
            <i className="ti ti-x" aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          <div className="form-row">
            <div className="form-group">
              <label>Référence</label>
              <input value={form.ref} onChange={(e) => set("ref", e.target.value)} placeholder="PRD-XXX" />
              {errors.ref && <span className="form-error">{errors.ref}</span>}
            </div>
            <div className="form-group">
              <label>Catégorie</label>
              <select value={form.categorie} onChange={(e) => set("categorie", e.target.value)}>
                {CATEGORIES.filter((c) => c !== "Tous").map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Nom du produit</label>
            <input value={form.nom} onChange={(e) => set("nom", e.target.value)} placeholder="Nom complet du produit" />
            {errors.nom && <span className="form-error">{errors.nom}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Prix unitaire (DT)</label>
              <input type="number" min="0" value={form.prix} onChange={(e) => set("prix", e.target.value)} placeholder="0" />
              {errors.prix && <span className="form-error">{errors.prix}</span>}
            </div>
            <div className="form-group">
              <label>Stock actuel</label>
              <input type="number" min="0" value={form.stock} onChange={(e) => set("stock", e.target.value)} placeholder="0" />
              {errors.stock && <span className="form-error">{errors.stock}</span>}
            </div>
            <div className="form-group">
              <label>Seuil d'alerte</label>
              <input type="number" min="1" value={form.seuil} onChange={(e) => set("seuil", e.target.value)} placeholder="10" />
              {errors.seuil && <span className="form-error">{errors.seuil}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Fournisseur</label>
            <input value={form.fournisseur} onChange={(e) => set("fournisseur", e.target.value)} placeholder="Nom du fournisseur" />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Annuler</button>
          <button className="btn-primary" onClick={handleSave}>
            <i className="ti ti-check" aria-hidden="true" />
            {produit ? "Enregistrer" : "Ajouter"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ConfirmModal({ nom, onConfirm, onClose }) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal--sm">
        <div className="modal-header">
          <h2 className="modal-title">Confirmer la suppression</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fermer">
            <i className="ti ti-x" aria-hidden="true" />
          </button>
        </div>
        <div className="modal-body">
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>
            Supprimer <strong style={{ color: "var(--text-primary)" }}>{nom}</strong> de l'inventaire ?
            Cette action est irréversible.
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Annuler</button>
          <button className="btn-danger" onClick={onConfirm}>
            <i className="ti ti-trash" aria-hidden="true" />
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Inventaire() {
  const [produits, setProduits] = useState(PRODUITS_INIT);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Tous");
  const [modal, setModal] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const filtres = useMemo(() => {
    return produits.filter((p) => {
      const matchCat = categorie === "Tous" || p.categorie === categorie;
      const q = recherche.toLowerCase();
      const matchQ = !q || p.nom.toLowerCase().includes(q) || p.ref.toLowerCase().includes(q) || p.fournisseur.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [produits, recherche, categorie]);

  const handleSave = (form) => {
    if (modal.type === "edit") {
      setProduits((prev) => prev.map((p) => (p.id === modal.produit.id ? { ...p, ...form } : p)));
    } else {
      const newId = Math.max(...produits.map((p) => p.id)) + 1;
      setProduits((prev) => [...prev, { ...form, id: newId }]);
    }
    setModal(null);
  };

  const handleDelete = (id) => {
    setProduits((prev) => prev.filter((p) => p.id !== id));
    setConfirmId(null);
  };

  const produitASupp = produits.find((p) => p.id === confirmId);
  const totalValeur = produits.reduce((s, p) => s + p.prix * p.stock, 0);
  const enAlerte = produits.filter((p) => getStatut(p.stock, p.seuil) !== "ok").length;

  return (
    <div className="inventaire">

      {/* Stats rapides */}
      <div className="inv-stats">
        <div className="inv-stat">
          <span className="inv-stat-val">{produits.length}</span>
          <span className="inv-stat-lbl">Références</span>
        </div>
        <div className="inv-stat-sep" />
        <div className="inv-stat">
          <span className="inv-stat-val">{totalValeur.toLocaleString("fr-FR")} DT</span>
          <span className="inv-stat-lbl">Valeur totale</span>
        </div>
        <div className="inv-stat-sep" />
        <div className="inv-stat">
          <span className="inv-stat-val" style={{ color: enAlerte > 0 ? "#E24B4A" : "#3B6D11" }}>{enAlerte}</span>
          <span className="inv-stat-lbl">En alerte</span>
        </div>
        <div className="inv-stat-sep" />
        <div className="inv-stat">
          <span className="inv-stat-val">{filtres.length}</span>
          <span className="inv-stat-lbl">Affichés</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="inv-toolbar">
        <div className="inv-filters">
          <div className="search-box">
            <i className="ti ti-search" aria-hidden="true" />
            <input
              type="search"
              placeholder="Rechercher par nom, réf, fournisseur…"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              aria-label="Rechercher un produit"
            />
          </div>
          <div className="cat-tabs">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`cat-tab${categorie === c ? " active" : ""}`}
                onClick={() => setCategorie(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <button
          className="btn-primary"
          onClick={() => setModal({ type: "add", produit: null })}
        >
          <i className="ti ti-plus" aria-hidden="true" />
          Nouveau produit
        </button>
      </div>

      {/* Table */}
      <div className="card table-card">
        <div className="table-wrap">
          <table className="inv-table">
            <thead>
              <tr>
                <th>Référence</th>
                <th>Produit</th>
                <th>Catégorie</th>
                <th style={{ textAlign: "right" }}>Prix unit.</th>
                <th style={{ textAlign: "right" }}>Stock</th>
                <th style={{ textAlign: "right" }}>Valeur</th>
                <th>Statut</th>
                <th>Fournisseur</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtres.length === 0 ? (
                <tr>
                  <td colSpan={9} className="table-empty">
                    <i className="ti ti-search-off" aria-hidden="true" />
                    <span>Aucun produit trouvé</span>
                  </td>
                </tr>
              ) : (
                filtres.map((p) => (
                  <tr key={p.id}>
                    <td><span className="ref-tag">{p.ref}</span></td>
                    <td className="td-nom">{p.nom}</td>
                    <td><span className="cat-pill">{p.categorie}</span></td>
                    <td style={{ textAlign: "right", fontWeight: 500 }}>{p.prix.toLocaleString("fr-FR")} DT</td>
                    <td style={{ textAlign: "right" }}>
                      <span style={{ fontWeight: 600, color: p.stock <= p.seuil ? "#E24B4A" : "var(--text-primary)" }}>
                        {p.stock}
                      </span>
                    </td>
                    <td style={{ textAlign: "right", color: "var(--text-secondary)" }}>
                      {(p.prix * p.stock).toLocaleString("fr-FR")} DT
                    </td>
                    <td><StatutBadge stock={p.stock} seuil={p.seuil} /></td>
                    <td className="td-fournisseur">{p.fournisseur}</td>
                    <td>
                      <div className="action-btns">
                        <button
                          className="action-btn action-btn--edit"
                          onClick={() => setModal({ type: "edit", produit: p })}
                          aria-label={`Modifier ${p.nom}`}
                        >
                          <i className="ti ti-edit" aria-hidden="true" />
                        </button>
                        <button
                          className="action-btn action-btn--delete"
                          onClick={() => setConfirmId(p.id)}
                          aria-label={`Supprimer ${p.nom}`}
                        >
                          <i className="ti ti-trash" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <Modal
          produit={modal.produit}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}

      {confirmId && (
        <ConfirmModal
          nom={produitASupp?.nom}
          onConfirm={() => handleDelete(confirmId)}
          onClose={() => setConfirmId(null)}
        />
      )}
    </div>
  );
}
