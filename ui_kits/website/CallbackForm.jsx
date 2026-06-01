/* Callback request modal — the interactive flow */
function CallbackModal({ open, onClose }) {
  const [step, setStep] = React.useState("form");
  const [phone, setPhone] = React.useState("");
  const [zip, setZip] = React.useState("");
  const [type, setType] = React.useState("Plus de connexion");
  const [err, setErr] = React.useState(false);

  React.useEffect(() => { if (open) { setStep("form"); setPhone(""); setZip(""); setErr(false); } }, [open]);
  if (!open) return null;

  const types = ["Plus de connexion", "Box / routeur", "Wi-Fi instable", "Débit faible", "Raccordement fibre", "Autre"];
  const submit = () => {
    if (phone.replace(/\D/g, "").length < 8) { setErr(true); return; }
    setStep("done");
  };
  const ref = "UF-" + Math.floor(2000 + Math.random() * 7999);

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(12,30,51,.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-lg)", width: "100%", maxWidth: 460, padding: 30, position: "relative" }}>
        <button onClick={onClose} aria-label="Fermer" style={{ position: "absolute", top: 18, right: 18, border: 0, background: "var(--bg3)", borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--fg2)" }}>
          <Icon name="x" size={18} />
        </button>

        {step === "form" ? (
          <div>
            <Badge tone="success" pulse style={{ marginBottom: 16 }}>Technicien disponible</Badge>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, letterSpacing: "-0.01em", color: "var(--uf-navy-900)", margin: "0 0 6px" }}>Être rappelé en 5 min</h3>
            <p style={{ fontSize: 15, color: "var(--fg2)", margin: "0 0 22px" }}>Laissez votre numéro, un technicien vous rappelle gratuitement.</p>

            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--fg1)", display: "block", marginBottom: 6 }}>Type de panne</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
              {types.map((t) => (
                <button key={t} onClick={() => setType(t)} style={{
                  fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, padding: "7px 13px", borderRadius: "var(--radius-pill)", cursor: "pointer",
                  border: "1.5px solid " + (type === t ? "var(--accent)" : "var(--border-strong)"),
                  background: type === t ? "var(--accent-tint)" : "#fff", color: type === t ? "var(--accent)" : "var(--fg2)",
                }}>{t}</button>
              ))}
            </div>

            <div className="uf-modal-fields" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 12, marginBottom: 8 }}>
              <Field icon="phone" label="Téléphone" value={phone} onChange={(v) => { setPhone(v); setErr(false); }} placeholder="06 12 34 56 78" error={err} />
              <Field icon="map-pin" label="Code postal" value={zip} onChange={setZip} placeholder="75011" />
            </div>
            {err && <div style={{ fontSize: 12.5, color: "var(--accent)", marginBottom: 10 }}>Indiquez un numéro où nous pouvons vous joindre.</div>}

            <Button variant="primary" full size="lg" icon="phone-call" onClick={submit} style={{ marginTop: 12 }}>Être rappelé maintenant</Button>
            <p style={{ fontSize: 12.5, color: "var(--fg3)", textAlign: "center", margin: "14px 0 0" }}>Gratuit et sans engagement · 7j/7 de 8 h à 21 h</p>
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "10px 0" }}>
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--success-tint)", color: "var(--success)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
              <Icon name="check" size={34} strokeWidth={2.4} />
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, color: "var(--uf-navy-900)", margin: "0 0 8px" }}>Demande envoyée</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--fg2)", margin: "0 0 20px" }}>Un technicien vous rappelle dans <strong style={{ color: "var(--uf-navy-900)" }}>environ 5 minutes</strong> au sujet de : « {type} ».</p>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "var(--bg3)", borderRadius: "var(--radius-md)", padding: "12px 18px", marginBottom: 22 }}>
              <Icon name="hash" size={16} color="var(--fg3)" />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 15, fontWeight: 600, color: "var(--uf-navy-900)" }}>{ref}</span>
            </div>
            <Button variant="secondary" full onClick={onClose}>Fermer</Button>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ icon, label, value, onChange, placeholder, error }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <div>
      <label style={{ fontSize: 13, fontWeight: 600, color: "var(--fg1)", display: "block", marginBottom: 6 }}>{label}</label>
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#fff", borderRadius: "var(--radius-sm)", padding: "11px 12px",
        border: "1.5px solid " + (error ? "var(--accent)" : focus ? "var(--accent)" : "var(--border-strong)"),
        boxShadow: focus ? "0 0 0 3px var(--focus-ring)" : "none", transition: "border-color var(--dur), box-shadow var(--dur)" }}>
        <Icon name={icon} size={17} color="var(--fg3)" />
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ border: 0, outline: 0, fontFamily: "var(--font-body)", fontSize: 15, width: "100%", background: "transparent", color: "var(--fg1)" }} />
      </div>
    </div>
  );
}

Object.assign(window, { CallbackModal });
