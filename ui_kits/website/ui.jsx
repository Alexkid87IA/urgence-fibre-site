/* Urgence Fibre — shared UI primitives */
const { useState, useEffect, useRef } = React; // shared across all babel scripts (single global scope)

/* --- Icon (Lucide, mutated inside a React-owned span) --- */
function Icon({ name, size = 20, color, strokeWidth = 1.9, fill, style = {}, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = "";
    const i = document.createElement("i");
    i.setAttribute("data-lucide", name);
    ref.current.appendChild(i);
    const attrs = { width: size, height: size, "stroke-width": strokeWidth };
    if (fill) attrs.fill = fill;
    window.lucide.createIcons({ nameAttr: "data-lucide", attrs });
  });
  return <span ref={ref} className={"uf-icon " + className} style={{ display: "inline-flex", color, lineHeight: 0, ...style }} />;
}

/* --- Container --- */
function Container({ children, style = {}, narrow = false, className = "" }) {
  return <div className={className} style={{ width: "100%", maxWidth: narrow ? 880 : "var(--maxw)", margin: "0 auto", padding: "0 24px", ...style }}>{children}</div>;
}

/* --- Section --- */
function Section({ children, dark = false, alt = false, id, style = {}, className = "" }) {
  const bg = dark ? "var(--bg-dark)" : alt ? "var(--bg2)" : "var(--bg1)";
  return (
    <section id={id} className={"uf-section-pad " + className} style={{ background: bg, padding: "var(--space-9) 0", color: dark ? "#fff" : "var(--fg1)", ...style }}>
      {children}
    </section>
  );
}

/* --- Eyebrow --- */
function Eyebrow({ children, onDark = false, style = {} }) {
  return <div className="uf-eyebrow" style={{ color: onDark ? "var(--uf-red-400)" : "var(--accent)", marginBottom: 14, ...style }}>{children}</div>;
}

/* --- Button --- */
function Button({ children, variant = "primary", size = "md", icon, iconRight, onClick, href, full = false, style = {} }) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const pad = size === "lg" ? "15px 28px" : size === "sm" ? "9px 16px" : "13px 24px";
  const fs = size === "lg" ? 17 : size === "sm" ? 14 : 15.5;
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 9,
    fontFamily: "var(--font-body)", fontWeight: 600, fontSize: fs, lineHeight: 1,
    borderRadius: "var(--radius-pill)", padding: pad, border: "1.5px solid transparent",
    cursor: "pointer", whiteSpace: "nowrap", textDecoration: "none", width: full ? "100%" : "auto",
    transition: "background var(--dur) var(--ease-out), transform var(--dur-fast) var(--ease-out), border-color var(--dur) var(--ease-out)",
    transform: press ? "scale(0.98)" : "scale(1)", ...style,
  };
  const variants = {
    primary: { background: hover ? "var(--accent-hover)" : "var(--accent)", color: "#fff", boxShadow: "var(--shadow-accent)" },
    secondary: { background: "#fff", color: "var(--uf-navy-900)", borderColor: hover ? "var(--uf-navy-900)" : "var(--border-strong)" },
    onDark: { background: hover ? "rgba(255,255,255,.14)" : "rgba(255,255,255,.08)", color: "#fff", borderColor: "rgba(255,255,255,.25)" },
    ghost: { background: "transparent", color: "var(--accent)" },
  };
  const Tag = href ? "a" : "button";
  return (
    <Tag href={href} onClick={onClick} style={{ ...base, ...variants[variant] }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)}>
      {icon && <Icon name={icon} size={fs + 3} />}
      {children}
      {iconRight && <Icon name={iconRight} size={fs + 1} />}
    </Tag>
  );
}

/* --- Badge --- */
function Badge({ children, tone = "neutral", icon, pulse = false, style = {} }) {
  const tones = {
    danger: { background: "var(--accent)", color: "#fff" },
    warning: { background: "var(--warning-tint)", color: "var(--uf-amber-700)" },
    success: { background: "var(--success-tint)", color: "var(--success)" },
    dark: { background: "var(--uf-navy-900)", color: "#fff" },
    light: { background: "rgba(255,255,255,.12)", color: "#fff" },
    neutral: { background: "var(--bg3)", color: "var(--fg2)" },
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 13, padding: "6px 13px", borderRadius: "var(--radius-pill)", whiteSpace: "nowrap", ...tones[tone], ...style }}>
      {pulse && <span className="uf-pulse-dot" />}
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  );
}

/* --- Logo lockup --- */
function Logo({ onDark = false, size = 42 }) {
  return (
    <a href="#top" style={{ display: "inline-flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
      <img src="../../assets/logo-mark.svg" alt="Urgence Fibre" style={{ width: size, height: size, display: "block" }} />
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: size * 0.5, letterSpacing: "-0.01em", color: onDark ? "#fff" : "var(--uf-navy-900)" }}>
          Urgence<span style={{ fontWeight: 600 }}> Fibre</span>
        </span>
        <span className="uf-logo-tagline" style={{ fontFamily: "var(--font-mono)", fontSize: size * 0.2, letterSpacing: "0.28em", marginTop: 4, color: "var(--accent)", textTransform: "uppercase", whiteSpace: "nowrap" }}>Dépannage internet 24/7</span>
      </span>
    </a>
  );
}

/* --- Photo placeholder (no real imagery supplied) --- */
function Photo({ height = 340, label = "Photo · intervention", icon = "image", radius = "var(--radius-lg)", style = {} }) {
  return (
    <div style={{
      height, borderRadius: radius, position: "relative", overflow: "hidden",
      background: "var(--uf-navy-900)",
      backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,.10) 1px, transparent 0)",
      backgroundSize: "22px 22px",
      display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border)", ...style,
    }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, color: "rgba(255,255,255,.5)" }}>
        <Icon name={icon} size={30} />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</span>
      </div>
    </div>
  );
}

Object.assign(window, { Icon, Container, Section, Eyebrow, Button, Badge, Logo, Photo });
