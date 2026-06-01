/* Sticky site header + fixed mobile action bar */
const { useState: useStateH, useEffect: useEffectH } = React;

function SiteHeader({ onCallback }) {
  const [scrolled, setScrolled] = useStateH(false);
  useEffectH(() => {
    const el = document.querySelector("[data-scrollroot]") || window;
    const onScroll = () => {
      const y = el === window ? window.scrollY : el.scrollTop;
      setScrolled(y > 12);
    };
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const links = [["Services", "#services"], ["Comment ça marche", "#how"], ["Tarifs", "#pricing"], ["Zone 06", "#coverage"], ["Avis", "#avis"]];

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled ? "rgba(255,255,255,.85)" : "rgba(255,255,255,0)",
      backdropFilter: scrolled ? "saturate(180%) blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition: "background var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out)",
    }}>
      <Container style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 78 }}>
        <Logo size={40} />
        <nav className="uf-desktop-nav" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {links.map(([label, href]) => (
            <a key={href} href={href} style={{ fontFamily: "var(--font-body)", fontSize: 14.5, fontWeight: 500, color: "var(--fg2)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg2)")}>{label}</a>
          ))}
        </nav>
        <div className="uf-desktop-nav" style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <a href="https://wa.me/33600000000?text=Bonjour%2C%20j%27ai%20un%20probl%C3%A8me%20de%20connexion%20internet." target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14.5, color: "var(--uf-navy-900)", textDecoration: "none", whiteSpace: "nowrap" }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </a>
          <Button variant="primary" size="sm" icon="phone-call" onClick={onCallback}>Être rappelé</Button>
        </div>
        <div className="uf-mobile-only">
          <Button variant="primary" size="sm" icon="phone-call" onClick={onCallback}>Rappel</Button>
        </div>
      </Container>
    </header>
  );
}

function MobileActionBar({ onCallback }) {
  return (
    <div className="uf-mobile-only" style={{
      position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 60,
      gap: 10, padding: "12px 16px calc(12px + env(safe-area-inset-bottom))",
      background: "rgba(255,255,255,.92)", backdropFilter: "blur(12px)", borderTop: "1px solid var(--border)",
    }}>
      <Button variant="secondary" icon="phone" full href="tel:+33000000000" style={{ flex: 1 }}>Appeler</Button>
      <Button variant="primary" icon="phone-call" full onClick={onCallback} style={{ flex: 1 }}>Être rappelé</Button>
    </div>
  );
}

Object.assign(window, { SiteHeader, MobileActionBar });
