/* Final CTA band + footer */
function FinalCTA({ onCallback }) {
  return (
    <section className="uf-section-pad" style={{ background: "var(--accent)", padding: "var(--space-8) 0" }}>
      <Container className="uf-final-cta-wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32, flexWrap: "wrap" }}>
        <div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(28px,3.2vw,40px)", letterSpacing: "-0.02em", color: "#fff", margin: "0 0 8px" }}>
            Une panne ? On s'en occupe.
          </h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,.9)", margin: 0 }}>Un technicien vous rappelle en moins de 5 minutes.</p>
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <Button variant="onDark" size="lg" icon="phone-call" onClick={onCallback} style={{ background: "#fff", color: "var(--accent)", borderColor: "#fff" }}>Être rappelé</Button>
          <a href="tel:+33970000000" style={{ display: "inline-flex", alignItems: "center", gap: 9, fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 18, color: "#fff", textDecoration: "none", padding: "15px 8px", whiteSpace: "nowrap" }}>
            <Icon name="phone" size={19} />09 70 00 00 00
          </a>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  const cols = [
    ["Services", ["Plus de connexion", "Box & routeur", "Raccordement fibre", "Wi-Fi & débit", "Emménagement"]],
    ["Entreprise", ["Comment ça marche", "Tarifs", "Zone couverte", "Avis clients", "Devenir technicien"]],
    ["Contact", ["09 70 00 00 00", "contact@urgencefibre.fr", "7j/7 · 8 h – 21 h", "Demande de rappel"]],
  ];
  return (
    <footer style={{ background: "var(--bg-dark)", color: "#fff", padding: "var(--space-8) 0 var(--space-6)" }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 32, paddingBottom: 40, borderBottom: "1px solid rgba(255,255,255,.12)" }} className="uf-footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 16 }}>
              <span style={{ color: "#fff" }}><img src="../../assets/logo-mark.svg" alt="" style={{ width: 38, height: 38 }} /></span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 21, color: "#fff" }}>Urgence<span style={{ fontWeight: 600 }}> Fibre</span></span>
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--fg-on-dark-2)", maxWidth: 280, margin: 0 }}>
              Dépannage d'urgence fibre et internet dans les Alpes-Maritimes (06). Nice, Cannes, Antibes, Grasse et alentours. 7j/7.
            </p>
          </div>
          {cols.map(([title, items]) => (
            <div key={title}>
              <div className="uf-eyebrow" style={{ color: "var(--uf-red-400)", marginBottom: 16 }}>{title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {items.map((it) => (
                  <a key={it} href="#" style={{ fontSize: 14, color: "var(--fg-on-dark-2)", textDecoration: "none" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg-on-dark-2)")}>{it}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="uf-footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 22, flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontSize: 13, color: "var(--fg-on-dark-2)" }}>© 2026 Urgence Fibre — Site vitrine de démonstration. Tous droits réservés.</span>
          <div style={{ display: "flex", gap: 22 }}>
            {["Mentions légales", "Confidentialité", "CGV"].map((l) => (
              <a key={l} href="#" style={{ fontSize: 13, color: "var(--fg-on-dark-2)", textDecoration: "none" }}>{l}</a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

Object.assign(window, { FinalCTA, Footer });
