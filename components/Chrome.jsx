/* eslint-disable */
/* WIMB UI Kit — shared atoms.
   Exported to window for cross-script use under Babel. */

const { useState, useEffect, useRef, useMemo } = React;

/* ----------------------------------------------------------
   Vinyl glyph — the brand mark, used in header & footer.
   Approximated from the duotone vinyl record icon in Figma.
---------------------------------------------------------- */
function VinylGlyph({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="15.5" fill="#7A6E62" />
      <circle cx="16" cy="16" r="11" fill="#0D0D0D" opacity="0.85" />
      <circle cx="16" cy="16" r="9.5" fill="none" stroke="#7A6E62" strokeOpacity="0.35" strokeWidth="0.5" />
      <circle cx="16" cy="16" r="7" fill="none" stroke="#7A6E62" strokeOpacity="0.25" strokeWidth="0.5" />
      <circle cx="16" cy="16" r="4" fill="#7A6E62" opacity="0.9" />
      <circle cx="16" cy="16" r="1" fill="#0D0D0D" />
    </svg>
  );
}

/* ----------------------------------------------------------
   Header — vinyl + bracket-pipe + wordmark + 4-link nav.
---------------------------------------------------------- */
/* Map from nav label → static HTML file. "#" means no page exists yet. */
const NAV_LINKS = {
  "Home":        "Home page with player.html",
  "Curators":    "Curators page.html",
  "Albums":      "Albums browse page.html",
  "Most picked": "Canon page.html",
  "About":       "About page.html",
};

function Header({ active = "Curators" }) {
  const links = ["Curators", "Albums", "Most picked", "About"];
  // If the destination is "#" (no page yet), suppress the default click so
  // the URL hash doesn't change; otherwise let the browser follow the href.
  const guard = (label) => (e) => {
    if ((NAV_LINKS[label] || "#") === "#") e.preventDefault();
  };
  return (
    <header style={{
      width: "100%",
      height: 64,
      boxSizing: "border-box",
      background: "var(--wimb-bg-1)",
      borderBottom: "1px solid var(--wimb-line)",
      display: "flex",
      alignItems: "center",
      padding: "0 var(--wimb-gutter)",
      position: "sticky", top: 0, zIndex: 10,
    }}>
      <a
        href={NAV_LINKS["Home"]}
        aria-label="The WIMB Archive — home"
        style={{ display: "inline-flex", alignItems: "center" }}
      >
        <img
          src="assets/brand/logo.svg"
          alt="The WIMB Archive"
          style={{ display: "block", height: 28, width: "auto" }}
        />
      </a>
      <nav style={{ marginLeft: "auto", display: "flex", gap: 24 }}>
        {links.map((l) => (
          <a key={l}
             href={NAV_LINKS[l] || "#"}
             onClick={guard(l)}
             style={{
               fontSize: 16,
               lineHeight: "21px",
               letterSpacing: "-0.010em",
               color: active === l ? "var(--wimb-fg-0)" : "var(--wimb-fg-3)",
               cursor: "pointer",
             }}>{l}</a>
        ))}
      </nav>
    </header>
  );
}

/* ----------------------------------------------------------
   Footer — disclaimer panel.
---------------------------------------------------------- */
function Footer() {
  const linkStyle = { fontSize: 14, color: "var(--wimb-fg-1)", letterSpacing: "-0.010em" };
  const colHead = { fontSize: 10, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em", marginBottom: 4 };
  return (
    <footer style={{
      width: "100%", boxSizing: "border-box",
      background: "var(--wimb-bg-1)",
      borderTop: "1px solid var(--wimb-line)",
      padding: "48px var(--wimb-gutter) 32px",
      color: "var(--wimb-fg-3)",
      display: "flex", flexDirection: "column", gap: 36,
    }}>
      <div style={{
        display: "flex", flexDirection: "row",
        gap: 64, alignItems: "flex-start",
        justifyContent: "space-between",
      }}>
        <div style={{
          display: "flex", flexDirection: "column", gap: 16,
          maxWidth: 420, textAlign: "left",
        }}>
          <img
            src="assets/brand/logo.svg"
            alt="The WIMB Archive"
            style={{
              display: "block",
              height: 26,
              width: "auto",
              // Compensate for the pill's rounded left arc — nudges the
              // logo's optical left edge flush with the text below it.
              marginLeft: -2,
            }}
          />
          <div style={{ fontSize: 14, lineHeight: "22px", color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>
            Wrestling technology into submission since 2024.
          </div>
          <div style={{ fontSize: 12, lineHeight: "18px", color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>
            An unofficial fan project.<br/>
            Not affiliated with Amoeba Music.
          </div>
        </div>

        <div style={{ display: "flex", gap: 56, flexShrink: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={colHead}>Browse</div>
            <a href={NAV_LINKS["Curators"]} style={linkStyle}>Curators</a>
            <a href={NAV_LINKS["Albums"]} style={linkStyle}>Albums</a>
            <a href={NAV_LINKS["Most picked"]} style={linkStyle}>Most picked</a>
            <a href={NAV_LINKS["About"]} style={linkStyle}>About</a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={colHead}>Contact</div>
            <a href="mailto:seb@sooon.live" style={linkStyle}>seb@sooon.live</a>
            <a href="#" style={linkStyle}>@sooon.live</a>
          </div>
        </div>
      </div>

      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        paddingTop: 20, borderTop: "1px solid var(--wimb-line)",
        fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",
      }}>
        <span>© 2026 The WIMB Archive</span>
        <span>989 episodes · 575 pickers · 3,500 records</span>
      </div>
    </footer>
  );
}

/* ----------------------------------------------------------
   Button — outlined default + cream primary, 32 px height.
---------------------------------------------------------- */
function Button({ variant = "default", children, arrow = false, ...rest }) {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8,
    height: 32, padding: "0 12px",
    borderRadius: 6,
    fontFamily: "var(--wimb-font-sans)",
    fontSize: 16, lineHeight: 1,
    letterSpacing: "-0.010em",
    cursor: "pointer",
    transition: "border-color 120ms ease, color 120ms ease, background 120ms ease",
  };
  const variants = {
    default: {
      border: "1px solid var(--wimb-line)",
      background: "transparent",
      color: "var(--wimb-fg-0)",
    },
    primary: {
      border: "1px solid var(--wimb-fg-0)",
      background: "var(--wimb-fg-0)",
      color: "var(--wimb-bg-0)",
    },
    ghost: {
      border: "1px solid transparent",
      background: "transparent",
      color: "var(--wimb-fg-2)",
    },
  };
  return (
    <button {...rest} style={{ ...base, ...variants[variant], ...(rest.style || {}) }}>
      {children}
      {arrow && <span style={{ fontSize: 12, transform: "translateY(-1px)" }}>↗</span>}
    </button>
  );
}

Object.assign(window, { VinylGlyph, Header, Footer, Button });
