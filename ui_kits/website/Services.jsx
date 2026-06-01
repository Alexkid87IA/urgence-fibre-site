/* Services grid + How it works */
const SERVICES = [
  ["wifi-off", "Plus de connexion", "Diagnostic complet ligne, box et raccordement. On localise la panne et on rétablit l'accès.", "dès 49 €"],
  ["router", "Box ou routeur en panne", "Reconfiguration, remplacement ou contournement du matériel défectueux de votre opérateur.", "dès 59 €"],
  ["cable", "Raccordement fibre", "Tirage, soudure et mise en service de la fibre jusqu'à votre logement ou local pro.", "sur devis"],
  ["activity", "Débit faible, lenteurs", "Mesure du débit réel, optimisation Wi-Fi et câblage pour retrouver la pleine vitesse.", "dès 49 €"],
  ["signal", "Wi-Fi qui coupe", "Analyse de couverture, repositionnement et installation de répéteurs si nécessaire.", "dès 49 €"],
  ["truck", "Emménagement", "Mise en service complète de votre connexion dans un nouveau logement ou bureau.", "dès 69 €"],
];

function Services() {
  return (
    <Section id="services" alt>
      <Container>
        <div style={{ maxWidth: 640, marginBottom: 44 }}>
          <Eyebrow>Nos interventions</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(30px,3.4vw,42px)", letterSpacing: "-0.02em", color: "var(--uf-navy-900)", margin: "0 0 14px" }}>
            Une panne, une solution
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--fg2)", margin: 0 }}>
            Quel que soit votre opérateur, nous intervenons sur l'ensemble des problèmes de connexion dans les Alpes-Maritimes, chez les particuliers comme chez les professionnels.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }} className="uf-grid-3">
          {SERVICES.map((s) => <ServiceCard key={s[1]} icon={s[0]} title={s[1]} desc={s[2]} price={s[3]} />)}
        </div>
      </Container>
    </Section>
  );
}

function ServiceCard({ icon, title, desc, price }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 24,
        boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-sm)", transform: hover ? "translateY(-3px)" : "none",
        transition: "box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)", cursor: "default",
      }}>
      <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: "var(--accent-tint)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
        <Icon name={icon} size={25} />
      </div>
      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--uf-navy-900)", margin: "0 0 8px" }}>{title}</h3>
      <p style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--fg2)", margin: "0 0 16px" }}>{desc}</p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 600, color: "var(--uf-navy-900)", whiteSpace: "nowrap" }}>{price}</span>
        <Icon name="arrow-right" size={18} color={hover ? "var(--accent)" : "var(--fg3)"} />
      </div>
    </div>
  );
}

const STEPS = [
  ["message-square", "Décrivez votre panne", "En ligne ou par téléphone, en 2 minutes. Aucun engagement."],
  ["phone-call", "On vous rappelle", "Un technicien vous rappelle sous 5 min et pose un premier diagnostic."],
  ["wrench", "Intervention", "Sur place ou à distance, avec devis clair validé avant toute réparation."],
  ["check-circle", "Connexion rétablie", "Vous repartez connecté. Suivi et garantie d'intervention 30 jours."],
];

function HowItWorks() {
  return (
    <Section id="how">
      <Container>
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 50px" }}>
          <Eyebrow style={{ display: "inline-block" }}>Comment ça marche</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(30px,3.4vw,42px)", letterSpacing: "-0.02em", color: "var(--uf-navy-900)", margin: 0 }}>
            Reconnecté en 4 étapes
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }} className="uf-grid-4">
          {STEPS.map((s, i) => (
            <div key={s[1]} style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 46, height: 46, borderRadius: "50%", background: "var(--uf-navy-900)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>
                  <Icon name={s[0]} size={22} />
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>0{i + 1}</span>
              </div>
              <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--uf-navy-900)", margin: "0 0 7px" }}>{s[1]}</h4>
              <p style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--fg2)", margin: 0 }}>{s[2]}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

Object.assign(window, { Services, HowItWorks });
