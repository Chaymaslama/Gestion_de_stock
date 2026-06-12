import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";

const ventes = [
  { mois: "Jan", ca: 52400, commandes: 198 },
  { mois: "Fév", ca: 58100, commandes: 221 },
  { mois: "Mar", ca: 61300, commandes: 234 },
  { mois: "Avr", ca: 70200, commandes: 265 },
  { mois: "Mai", ca: 71800, commandes: 288 },
  { mois: "Juin", ca: 84320, commandes: 312 },
];

const alertes = [
  { id: 1, nom: "Processeur i7-13700", categorie: "Informatique", stock: 2, seuil: 10, statut: "rupture" },
  { id: 2, nom: "Sony WH-1000XM5", categorie: "Audio", stock: 1, seuil: 5, statut: "rupture" },
  { id: 3, nom: "Cartouche HP 305XL", categorie: "Bureau", stock: 11, seuil: 20, statut: "faible" },
  { id: 4, nom: "Samsung Galaxy A54", categorie: "Téléphonie", stock: 9, seuil: 15, statut: "faible" },
];

const topProduits = [
  { nom: 'Écran Dell 27"', ventes: 48 },
  { nom: "Laptop ThinkPad", ventes: 31 },
  { nom: "iPhone 15 Pro", ventes: 27 },
  { nom: "Clavier MX Keys", ventes: 62 },
  { nom: "Galaxy A54", ventes: 24 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="tooltip-label">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="tooltip-row">
          <span className="tooltip-dot" style={{ background: p.color }} />
          <span>{p.name} : </span>
          <strong>
            {p.dataKey === "ca"
              ? p.value.toLocaleString("fr-FR") + " DT"
              : p.value + " cmd"}
          </strong>
        </div>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const last = ventes[ventes.length - 1];
  const prev = ventes[ventes.length - 2];
  const deltaCA = (((last.ca - prev.ca) / prev.ca) * 100).toFixed(1);
  const deltaCmd = last.commandes - prev.commandes;

  return (
    <div className="dashboard">

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon kpi-icon--teal">
            <i className="ti ti-cash" aria-hidden="true" />
          </div>
          <div className="kpi-body">
            <div className="kpi-label">Chiffre d'affaires</div>
            <div className="kpi-value">{last.ca.toLocaleString("fr-FR")} DT</div>
            <div className={`kpi-delta ${deltaCA > 0 ? "delta-up" : "delta-down"}`}>
              {deltaCA > 0 ? "↑" : "↓"} {Math.abs(deltaCA)}% vs mois dernier
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon kpi-icon--purple">
            <i className="ti ti-shopping-cart" aria-hidden="true" />
          </div>
          <div className="kpi-body">
            <div className="kpi-label">Commandes</div>
            <div className="kpi-value">{last.commandes}</div>
            <div className="kpi-delta delta-up">↑ {deltaCmd} ce mois</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon kpi-icon--amber">
            <i className="ti ti-package" aria-hidden="true" />
          </div>
          <div className="kpi-body">
            <div className="kpi-label">Références en stock</div>
            <div className="kpi-value">1 847</div>
            <div className="kpi-delta delta-down">↓ 3 ruptures actives</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon kpi-icon--green">
            <i className="ti ti-coin" aria-hidden="true" />
          </div>
          <div className="kpi-body">
            <div className="kpi-label">Marge brute</div>
            <div className="kpi-value">38%</div>
            <div className="kpi-delta delta-up">↑ 2 pts ce mois</div>
          </div>
        </div>
      </div>

      <div className="charts-row">
        <div className="card chart-card">
          <div className="card-header">
            <span className="card-title">Évolution des ventes</span>
            <span className="card-subtitle">Jan — Juin 2026</span>
          </div>
          <div className="chart-legend">
            <span className="legend-item"><span className="legend-dot" style={{ background: "#1D9E75" }} />CA (DT)</span>
            <span className="legend-item"><span className="legend-dot" style={{ background: "#7F77DD" }} />Commandes</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={ventes} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="mois" tick={{ fontSize: 12, fill: "#9e9e9a" }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="ca" tickFormatter={(v) => (v / 1000).toFixed(0) + "k"} tick={{ fontSize: 11, fill: "#9e9e9a" }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="cmd" orientation="right" tick={{ fontSize: 11, fill: "#9e9e9a" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line yAxisId="ca" type="monotone" dataKey="ca" name="CA" stroke="#1D9E75" strokeWidth={2} dot={{ r: 4, fill: "#1D9E75" }} activeDot={{ r: 6 }} />
              <Line yAxisId="cmd" type="monotone" dataKey="commandes" name="Commandes" stroke="#7F77DD" strokeWidth={2} strokeDasharray="5 3" dot={{ r: 4, fill: "#7F77DD" }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <span className="card-title">Top 5 produits</span>
            <span className="card-subtitle">unités vendues ce mois</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={topProduits} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#9e9e9a" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="nom" width={130} tick={{ fontSize: 11, fill: "#6b6b67" }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "rgba(0,0,0,0.04)" }} formatter={(v) => [v + " unités", "Ventes"]} />
              <Bar dataKey="ventes" fill="#5DCAA5" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bottom-row">
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              <i className="ti ti-alert-triangle" style={{ color: "#E24B4A", marginRight: 6, verticalAlign: -2 }} aria-hidden="true" />
              Alertes stock
            </span>
            <span className="badge-count">{alertes.length}</span>
          </div>
          <div className="alerte-list">
            {alertes.map((a) => (
              <div key={a.id} className="alerte-row">
                <div className={`alerte-indicator ${a.statut === "rupture" ? "ind-danger" : "ind-warning"}`} />
                <div className="alerte-info">
                  <div className="alerte-nom">{a.nom}</div>
                  <div className="alerte-cat">{a.categorie}</div>
                </div>
                <div className="alerte-stock">
                  <div className="alerte-qty">{a.stock} unités</div>
                  <div className="alerte-seuil">seuil : {a.seuil}</div>
                </div>
                <span className={`statut-badge ${a.statut === "rupture" ? "badge-danger" : "badge-warning"}`}>
                  {a.statut === "rupture" ? "Rupture" : "Faible"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Activité récente</span>
          </div>
          <div className="activity-list">
            {[
              { icon: "ti-check", color: "#1D9E75", bg: "#E1F5EE", text: "Commande #C-4416 confirmée", time: "Il y a 5 min" },
              { icon: "ti-package", color: "#7F77DD", bg: "#EEEDFE", text: 'Réception 50x Écran Dell 27"', time: "Il y a 23 min" },
              { icon: "ti-alert-circle", color: "#E24B4A", bg: "#FCEBEB", text: "Rupture : Sony WH-1000XM5", time: "Il y a 1h" },
              { icon: "ti-user-plus", color: "#EF9F27", bg: "#FAEEDA", text: "Nouveau client : Sonia Brik", time: "Il y a 2h" },
              { icon: "ti-file-invoice", color: "#378ADD", bg: "#E6F1FB", text: "Facture F-2026-311 émise", time: "Il y a 3h" },
              { icon: "ti-tag", color: "#D4537E", bg: "#FBEAF0", text: "Promo -20% smartphones activée", time: "Il y a 5h" },
            ].map((item, i) => (
              <div key={i} className="activity-row">
                <div className="activity-icon" style={{ background: item.bg, color: item.color }}>
                  <i className={`ti ${item.icon}`} aria-hidden="true" />
                </div>
                <div className="activity-body">
                  <div className="activity-text">{item.text}</div>
                  <div className="activity-time">{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
