/* eslint-disable */
/* ============================================================
   CANON V2 — Tiered pyramid
   ------------------------------------------------------------
   Records grouped by tier of significance: Foundational (7+),
   Essential (5–6), Notable (3–4), Sleepers (\u22642). Each
   tier renders with a different scale, mirroring importance.
   ============================================================ */

function CanonV2() {
  const groups = [
    { label: "Foundational", sub: "Seven picks or more — the core of the canon.",
      filter: (r) => r.picks >= 7, size: "xl" },
    { label: "Essential",    sub: "Five to six picks. Records the room agrees on.",
      filter: (r) => r.picks >= 5 && r.picks < 7, size: "lg" },
    { label: "Notable",      sub: "Three to four picks. Influential, just below.",
      filter: (r) => r.picks >= 3 && r.picks < 5, size: "md" },
    { label: "Sleepers",     sub: "Two picks. Quietly recurring.",
      filter: (r) => r.picks < 3, size: "sm" },
  ];

  const sizes = {
    xl: { cover: 320, title: 40, lh: "44px", gap: 80, cols: 2 },
    lg: { cover: 220, title: 28, lh: "32px", gap: 56, cols: 3 },
    md: { cover: 160, title: 20, lh: "24px", gap: 40, cols: 4 },
    sm: { cover: 120, title: 16, lh: "20px", gap: 32, cols: 5 },
  };

  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="Canon" onNav={() => {}} />

      {/* HERO */}
      <div style={{ padding: "120px var(--wimb-gutter) 80px" }}>
        <div style={{ maxWidth: 900 }}>
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em", marginBottom: 32,
          }}>The canon · organised by significance</div>
          <h1 style={{
            margin: 0, fontWeight: 400,
            fontSize: 88, lineHeight: "80px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
          }}>Four tiers of agreement.</h1>
          <p style={{
            margin: "32px 0 0", maxWidth: 640,
            fontSize: 22, lineHeight: "30px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>
            Not every canonical record carries the same weight. Some show up in nearly every bag; others recur quietly. We grouped them by how often they're picked — from foundational to the sleepers.
          </p>

          {/* Tier legend */}
          <div style={{
            marginTop: 56,
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24,
            borderTop: "1px solid var(--wimb-line)", paddingTop: 24,
          }}>
            {groups.map((g, i) => (
              <div key={g.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{
                  fontSize: 11, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em", fontVariantNumeric: "tabular-nums",
                }}>Tier {String(i + 1).padStart(2, "0")}</div>
                <div style={{ fontWeight: 700, fontSize: 22, color: "var(--wimb-fg-0)", letterSpacing: "0.040px" }}>{g.label}</div>
                <div style={{ fontSize: 12, color: "var(--wimb-fg-2)" }}>{CANON_DATA.filter(g.filter).length} records</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TIER SECTIONS */}
      {groups.map((g, gi) => {
        const items = CANON_DATA.filter(g.filter);
        if (items.length === 0) return null;
        const sz = sizes[g.size];
        const onPanel = gi % 2 === 0;
        return (
          <section key={g.label} style={{
            background: onPanel ? "var(--wimb-bg-1)" : "var(--wimb-bg-0)",
            borderTop: "1px solid var(--wimb-line)",
            borderBottom: gi === groups.length - 1 ? "1px solid var(--wimb-line)" : "none",
            padding: "96px var(--wimb-gutter)",
          }}>
            <div style={{
              display: "flex", alignItems: "baseline", gap: 24,
              marginBottom: 56,
              borderBottom: "1px solid var(--wimb-line)", paddingBottom: 24,
            }}>
              <div style={{
                fontWeight: 400, fontSize: 96, lineHeight: "88px",
                letterSpacing: "-0.030em", color: "var(--wimb-fg-0)",
                fontVariantNumeric: "tabular-nums",
              }}>0{gi + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontWeight: 700, fontSize: 32, lineHeight: "36px",
                  letterSpacing: "-0.015em", color: "var(--wimb-fg-0)",
                }}>{g.label}</div>
                <div style={{
                  marginTop: 8,
                  fontSize: 16, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em",
                }}>{g.sub}</div>
              </div>
              <div style={{
                fontSize: 12, color: "var(--wimb-fg-3)",
                letterSpacing: "-0.010em",
              }}>{items.length} records</div>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: `repeat(${sz.cols}, 1fr)`,
              gap: sz.gap,
            }}>
              {items.map((r) => (
                <a key={r.rank} href="#" onClick={(e) => e.preventDefault()} style={{
                  display: "flex", flexDirection: "column", gap: 16,
                  cursor: "pointer",
                }}>
                  <div style={{
                    width: "100%", aspectRatio: "1 / 1",
                    background: `url(${ALBUM_COVER_C}) center / cover no-repeat`,
                    borderRadius: 3,
                    boxShadow: g.size === "xl" ? "var(--wimb-shadow-vinyl)" : "none",
                  }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <div style={{
                      fontSize: 11, color: "var(--wimb-fg-3)",
                      letterSpacing: "-0.010em",
                      fontVariantNumeric: "tabular-nums",
                    }}>#{r.rank} · {r.picks}× picked</div>
                    <div style={{
                      fontWeight: 700, fontSize: sz.title, lineHeight: sz.lh,
                      letterSpacing: "-0.015em", color: "var(--wimb-fg-0)",
                    }}>{r.title}</div>
                    <div style={{ fontSize: 14, color: "var(--wimb-fg-2)" }}>{r.artist} · {r.year}</div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        );
      })}

      <Footer />
    </div>
  );
}

Object.assign(window, { CanonV2 });
