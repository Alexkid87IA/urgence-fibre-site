/* Hero — emergency + reassurance */
function Hero({ onCallback }) {
  return (
    <section id="top" className="uf-hero-section" style={{ background: "var(--bg1)", paddingTop: "var(--space-8)", paddingBottom: "var(--space-9)", position: "relative", overflow: "hidden" }}>
      <Container style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 56, alignItems: "center" }} className="uf-hero-grid">
        <div>
          <Badge tone="success" pulse style={{ marginBottom: 20 }}>Technicien disponible maintenant</Badge>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(40px, 5.2vw, 68px)", lineHeight: 1.02, letterSpacing: "-0.025em", color: "var(--uf-navy-900)", margin: "0 0 20px" }}>
            Plus de connexion ?<br /><span style={{ color: "var(--accent)" }}>On rétablit la vôtre.</span>
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 19, lineHeight: 1.6, color: "var(--fg2)", maxWidth: 520, margin: "0 0 28px" }}>
            Un technicien certifié dans les Alpes-Maritimes diagnostique votre panne internet ou fibre et la répare — souvent dans la journée. Devis clair avant intervention, sans abonnement.
          </p>
          <div className="uf-hero-buttons" style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 26 }}>
            <Button variant="primary" size="lg" icon="phone-call" onClick={onCallback}>Être rappelé en 5 min</Button>
            <Button variant="secondary" size="lg" iconRight="arrow-right" href="#how">Comment ça marche</Button>
          </div>
          <div className="uf-hero-reassurance" style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            {[["shield-check", "Techniciens certifiés"], ["file-text", "Devis avant intervention"], ["calendar-check", "7j/7, 8 h–21 h"]].map(([ic, t]) => (
              <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, color: "var(--fg3)", fontWeight: 500 }}>
                <Icon name={ic} size={17} color="var(--success)" />{t}
              </span>
            ))}
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <img className="uf-hero-img" src="../../assets/urgence-fibre-technicien.jpg" alt="Technicien fibre en intervention chez un client" style={{ width: "100%", height: 420, objectFit: "cover", borderRadius: "var(--radius-lg)", display: "block" }} />
          <div style={{
            position: "absolute", left: -18, bottom: 28, background: "#fff", borderRadius: "var(--radius-lg)",
            boxShadow: "var(--shadow-lg)", padding: "16px 18px", width: 250, border: "1px solid var(--border)",
          }} className="uf-hero-card">
            <div className="uf-eyebrow" style={{ marginBottom: 10, fontSize: 11 }}>Diagnostic en direct</div>
            <Row label="Ligne fibre" value="Signal perdu" tone="var(--accent)" />
            <Row label="Affaiblissement" value="-31 dB" tone="var(--uf-amber-700)" />
            <Row label="Intervention" value="≈ 1 h 30" tone="var(--success)" last />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Row({ label, value, tone, last }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: last ? "0" : "1px solid var(--border)" }}>
      <span style={{ fontSize: 13, color: "var(--fg3)" }}>{label}</span>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 13.5, fontWeight: 600, color: tone }}>{value}</span>
    </div>
  );
}

Object.assign(window, { Hero });
