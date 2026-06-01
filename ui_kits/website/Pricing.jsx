/* Transparent pricing */
const PLANS = [
  { name: "Diagnostic", price: "0 €", unit: "rappel offert", icon: "headphones", feats: ["Rappel sous 5 min", "Premier diagnostic par téléphone", "Estimation du délai et du tarif", "Sans engagement"], cta: "Être rappelé", variant: "secondary", popular: false },
  { name: "Intervention", price: "dès 49 €", unit: "déplacement inclus", icon: "wrench", feats: ["Technicien à domicile ou au bureau", "Devis validé avant réparation", "Box, Wi-Fi, câblage, débit", "Garantie d'intervention 30 jours"], cta: "Réserver une intervention", variant: "primary", popular: true },
  { name: "Raccordement fibre", price: "sur devis", unit: "soudure & mise en service", icon: "cable", feats: ["Tirage et soudure de fibre", "Pose de prise optique (PTO)", "Mise en service complète", "Pour particuliers & pros"], cta: "Demander un devis", variant: "secondary", popular: false },
];

function Pricing({ onCallback }) {
  return (
    <Section id="pricing" alt>
      <Container>
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 46px" }}>
          <Eyebrow style={{ display: "inline-block" }}>Tarifs</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(30px,3.4vw,42px)", letterSpacing: "-0.02em", color: "var(--uf-navy-900)", margin: "0 0 12px" }}>
            Des prix clairs, annoncés d'avance
          </h2>
          <p style={{ fontSize: 16.5, color: "var(--fg2)", margin: 0 }}>Aucun frais caché. Le devis est validé avant toute réparation.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, alignItems: "stretch" }} className="uf-grid-3">
          {PLANS.map((p) => (
            <div key={p.name} style={{
              position: "relative", background: "#fff", borderRadius: "var(--radius-xl)", padding: 30,
              border: p.popular ? "2px solid var(--accent)" : "1px solid var(--border)",
              boxShadow: p.popular ? "var(--shadow-lg)" : "var(--shadow-sm)",
              display: "flex", flexDirection: "column",
            }}>
              {p.popular && <span style={{ position: "absolute", top: -13, left: 30, background: "var(--accent)", color: "#fff", fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "5px 12px", borderRadius: "var(--radius-pill)", whiteSpace: "nowrap" }}>Le plus demandé</span>}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <div style={{ width: 40, height: 40, borderRadius: "var(--radius-md)", background: p.popular ? "var(--accent-tint)" : "var(--bg3)", color: p.popular ? "var(--accent)" : "var(--uf-navy-900)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={p.icon} size={21} />
                </div>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--uf-navy-900)" }}>{p.name}</span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 22 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 38, letterSpacing: "-0.02em", color: "var(--uf-navy-900)", whiteSpace: "nowrap" }}>{p.price}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--fg3)" }}>{p.unit}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 26, flex: 1 }}>
                {p.feats.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14.5, color: "var(--fg2)" }}>
                    <Icon name="check" size={18} color="var(--success)" style={{ marginTop: 1, flex: "0 0 auto" }} />{f}
                  </div>
                ))}
              </div>
              <Button variant={p.variant} full icon={p.popular ? "calendar-check" : undefined} onClick={onCallback}>{p.cta}</Button>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

Object.assign(window, { Pricing });
