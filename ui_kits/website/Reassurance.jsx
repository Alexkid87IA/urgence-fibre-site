/* Dark trust band + coverage checker + testimonials */
function TrustBand() {
  const stats = [["24 h", "Délai d'intervention moyen"], ["92 %", "Pannes résolues en < 2 h"], ["7/7", "Disponible, fériés inclus"], ["4,9/5", "Note moyenne sur 1 200 avis"]];
  return (
    <section className="uf-section-pad" style={{ background: "var(--bg-dark)", padding: "var(--space-7) 0", backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,.06) 1px, transparent 0)", backgroundSize: "26px 26px" }}>
      <Container style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }} className="uf-grid-4">
        {stats.map(([n, l]) => (
          <div key={l}>
            <div className="uf-trust-stat" style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 44, lineHeight: 1, letterSpacing: "-0.02em", color: "#fff", marginBottom: 8 }}>
              {n.split(/(\d[\d,]*)/).map((part, i) => /\d/.test(part) ? part : <span key={i} style={{ color: "var(--uf-red-400)" }}>{part}</span>)}
            </div>
            <div style={{ fontSize: 14, color: "var(--fg-on-dark-2)" }}>{l}</div>
          </div>
        ))}
      </Container>
    </section>
  );
}

function Coverage() {
  const [zip, setZip] = React.useState("");
  const [result, setResult] = React.useState(null);
  const check = () => {
    if (zip.trim().length >= 4) setResult("ok");
    else setResult("err");
  };
  const cities = ["Nice", "Cannes", "Antibes", "Grasse", "Sophia Antipolis", "Menton", "Cagnes-sur-Mer", "Le Cannet", "Mougins", "Valbonne"];
  return (
    <Section id="coverage" alt>
      <Container style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }} className="uf-hero-grid">
        <div>
          <Eyebrow>Zone couverte</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(28px,3.2vw,40px)", letterSpacing: "-0.02em", color: "var(--uf-navy-900)", margin: "0 0 14px" }}>
            Dépannage fibre dans les Alpes-Maritimes
          </h2>
          <p style={{ fontSize: 16.5, lineHeight: 1.6, color: "var(--fg2)", margin: "0 0 22px" }}>
            Nous intervenons dans tout le département des Alpes-Maritimes (06). Vérifiez la disponibilité d'un technicien dans votre secteur.
          </p>
          <div className="uf-coverage-input" style={{ display: "flex", gap: 10, maxWidth: 420 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, background: "#fff", border: "1.5px solid var(--border-strong)", borderRadius: "var(--radius-sm)", padding: "12px 14px", flex: 1 }}>
              <Icon name="map-pin" size={18} color="var(--fg3)" />
              <input value={zip} onChange={(e) => { setZip(e.target.value); setResult(null); }} placeholder="Votre code postal"
                style={{ border: 0, outline: 0, fontFamily: "var(--font-body)", fontSize: 15, width: "100%", background: "transparent", color: "var(--fg1)" }} />
            </div>
            <Button variant="primary" onClick={check}>Vérifier</Button>
          </div>
          {result === "ok" && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 16, color: "var(--success)", fontWeight: 600, fontSize: 15 }}>
              <Icon name="check-circle" size={20} />Zone couverte — technicien disponible dès aujourd'hui.
            </div>
          )}
          {result === "err" && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 16, color: "var(--accent)", fontWeight: 600, fontSize: 15 }}>
              <Icon name="alert-circle" size={20} />Saisissez un code postal valide.
            </div>
          )}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 26 }}>
            {cities.map((c) => (
              <span key={c} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--fg2)", background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-pill)", padding: "6px 12px" }}>
                <Icon name="map-pin" size={13} color="var(--accent)" />{c}
              </span>
            ))}
          </div>
        </div>
        <Photo height={380} label="Carte · zones d'intervention" icon="map" />
      </Container>
    </Section>
  );
}

const AVIS = [
  ["Claire M.", "Nice", 5, "Plus de fibre un dimanche soir, télétravail le lendemain. Technicien rappelé en 4 min, réparé en moins de 2 h. Impeccable."],
  ["Karim B.", "Antibes", 5, "Box HS, mon opérateur me donnait un rendez-vous sous 10 jours. Urgence Fibre est passé le jour même. Devis clair, rien à redire."],
  ["Sophie & TPE Studio D.", "Sophia Antipolis", 5, "Coupure en plein lancement produit. Diagnostic rapide, soudure refaite, connexion stable depuis. Service pro et rassurant."],
];

function Testimonials() {
  return (
    <Section id="avis">
      <Container>
        <div style={{ maxWidth: 600, marginBottom: 40 }}>
          <Eyebrow>Avis clients</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(28px,3.2vw,40px)", letterSpacing: "-0.02em", color: "var(--uf-navy-900)", margin: 0 }}>
            Ils ont retrouvé le réseau
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="uf-grid-3">
          {AVIS.map(([name, loc, stars, text]) => (
            <div key={name} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24, boxShadow: "var(--shadow-sm)" }}>
              <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                {Array.from({ length: stars }).map((_, i) => <Icon key={i} name="star" size={16} color="var(--warning)" fill="var(--warning)" />)}
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--fg1)", margin: "0 0 18px" }}>« {text} »</p>
              <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--uf-navy-100)", color: "var(--uf-navy-900)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>{name[0]}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--uf-navy-900)" }}>{name}</div>
                  <div style={{ fontSize: 12.5, color: "var(--fg3)" }}>{loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

Object.assign(window, { TrustBand, Coverage, Testimonials });
