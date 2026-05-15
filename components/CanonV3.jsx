/* eslint-disable */
/* ============================================================
   CANON V3 — Wall of vinyl (bento gallery)
   ------------------------------------------------------------
   The canon rendered as a dense gallery of vinyl. Most-picked
   records are huge; less-picked ones tile around them. Hover
   any to surface metadata. Browsing a real record library.
   ============================================================ */

function CanonV3() {
  const [hov, setHov] = useState(-1);

  // Pyramid of sizes - heroes (top 2), large (3-6), medium (7-10), small (11+)
  const heroes  = CANON_DATA.slice(0, 2);
  const larges  = CANON_DATA.slice(2, 6);
  const mediums = CANON_DATA.slice(6, 10);
  const smalls  = CANON_DATA.slice(10);

  const Tile = ({ r, size }) => {
    const dim = { hero: 460, large: 280, medium: 200, small: 160 }[size];
    const showInfoSize = size === "hero" || size === "large";
    const isHov = hov === r.rank;
    return (
      <a href="#" onClick={(e) => e.preventDefault()}
         onMouseEnter={() => setHov(r.rank)}
         onMouseLeave={() => setHov(-1)}
         style={{
           position: "relative",
           width: dim, height: dim, flexShrink: 0,
           cursor: "pointer",
           transition: "transform 220ms cubic-bezier(0.2,0,0.2,1)",
           transform: isHov ? "translateY(-4px)" : "translateY(0)",
         }}>
        {/* Vinyl behind */}
        <div style={{
          position: "absolute", left: 0, top: 0,
          width: dim, height: dim, borderRadius: "50%",
          background: "radial-gradient(circle, #0D0D0D 18%, #1C1C1C 19%, #1C1C1C 100%)",
          transform: isHov ? `translateX(${dim * 0.35}px)` : "translateX(0)",
          transition: "transform 500ms cubic-bezier(0.2,0,0.2,1)",
          boxShadow: "inset 0 0 0 1px rgba(60,60,60,0.4)",
        }}>
          {[0.35, 0.5, 0.65, 0.8, 0.92].map((rr, i) => (
            <div key={i} style={{
              position: "absolute", inset: `${(1 - rr) * 50}%`,
              borderRadius: "50%", border: "1px solid rgba(60,60,60,0.35)",
            }} />
          ))}
          <div style={{
            position: "absolute", inset: "42%", borderRadius: "50%",
            background: "var(--wimb-fg-4)",
          }} />
        </div>
        {/* Sleeve */}
        <div style={{
          position: "absolute", left: 0, top: 0,
          width: dim, height: dim, borderRadius: 3,
          background: `url(${ALBUM_COVER_C}) center / cover no-repeat`,
          boxShadow: size === "hero" ? "var(--wimb-shadow-vinyl)" : "0 8px 24px rgba(0,0,0,0.4)",
        }} />
        {/* Rank badge */}
        <div style={{
          position: "absolute", left: 12, top: 12,
          padding: "4px 8px", borderRadius: 3,
          background: "rgba(13,13,13,0.85)",
          fontSize: size === "hero" ? 14 : 11,
          fontWeight: 700, color: "var(--wimb-fg-0)",
          letterSpacing: "-0.010em",
          fontVariantNumeric: "tabular-nums",
        }}>#{String(r.rank).padStart(2, "0")}</div>
        {/* Picks badge */}
        <div style={{
          position: "absolute", right: 12, top: 12,
          padding: "4px 8px", borderRadius: 3,
          background: "rgba(13,13,13,0.85)",
          fontSize: size === "hero" ? 14 : 11,
          color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
          fontVariantNumeric: "tabular-nums",
        }}>{r.picks}×</div>
        {/* Info strip on hover (covers + always-on for hero/large) */}
        {(isHov || showInfoSize) && (
          <div style={{
            position: "absolute", left: 0, right: 0, bottom: 0,
            padding: size === "hero" ? "20px" : "12px",
            background: "linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(13,13,13,0.92) 70%)",
            borderRadius: "0 0 3px 3px",
            display: "flex", flexDirection: "column", gap: 4,
            opacity: isHov ? 1 : (showInfoSize ? 1 : 0),
            transition: "opacity 180ms ease",
          }}>
            <div style={{
              fontWeight: 700,
              fontSize: size === "hero" ? 28 : (size === "large" ? 18 : 14),
              lineHeight: size === "hero" ? "32px" : (size === "large" ? "22px" : "18px"),
              color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
            }}>{r.title}</div>
            <div style={{
              fontSize: size === "hero" ? 14 : 12,
              color: "var(--wimb-fg-2)", letterSpacing: "-0.010em",
            }}>{r.artist} · {r.year}</div>
          </div>
        )}
      </a>
    );
  };

  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="Canon" onNav={() => {}} />

      {/* HERO STRIP */}
      <div style={{ padding: "96px var(--wimb-gutter) 64px", display: "flex", alignItems: "flex-end", gap: 64 }}>
        <div style={{ flex: 1 }}>
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em", marginBottom: 24,
          }}>The canon · wall</div>
          <h1 style={{
            margin: 0, fontWeight: 400,
            fontSize: 88, lineHeight: "80px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
          }}>The wall.</h1>
        </div>
        <p style={{
          margin: 0, maxWidth: 420,
          fontSize: 16, lineHeight: "24px",
          letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
        }}>
          The 16 most-picked records, sized by how often they appear. Hover any sleeve to slide it off the vinyl and see what it is.
        </p>
      </div>

      {/* HEROES — the 2 biggest */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "80px var(--wimb-gutter)",
      }}>
        <div style={{ display: "flex", gap: 80, justifyContent: "center", flexWrap: "wrap" }}>
          {heroes.map((r) => <Tile key={r.rank} r={r} size="hero" />)}
        </div>
      </section>

      {/* LARGES — 4-up */}
      <section style={{ padding: "80px var(--wimb-gutter)" }}>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 16, marginBottom: 32,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 16,
        }}>
          <Eyebrow>Essentials · #3 – #6</Eyebrow>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>Five or more picks</div>
        </div>
        <div style={{ display: "flex", gap: 56, flexWrap: "wrap", justifyContent: "center" }}>
          {larges.map((r) => <Tile key={r.rank} r={r} size="large" />)}
        </div>
      </section>

      {/* MEDIUMS — 4-up */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "80px var(--wimb-gutter)",
      }}>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 16, marginBottom: 32,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 16,
        }}>
          <Eyebrow>Notable · #7 – #10</Eyebrow>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>Four picks each</div>
        </div>
        <div style={{ display: "flex", gap: 40, flexWrap: "wrap", justifyContent: "center" }}>
          {mediums.map((r) => <Tile key={r.rank} r={r} size="medium" />)}
        </div>
      </section>

      {/* SMALLS — remaining */}
      <section style={{ padding: "80px var(--wimb-gutter)" }}>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 16, marginBottom: 32,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 16,
        }}>
          <Eyebrow>Recurring · #11+</Eyebrow>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>Two–three picks</div>
        </div>
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap", justifyContent: "center" }}>
          {smalls.map((r) => <Tile key={r.rank} r={r} size="small" />)}
        </div>
      </section>

      <Footer />
    </div>
  );
}

Object.assign(window, { CanonV3 });
