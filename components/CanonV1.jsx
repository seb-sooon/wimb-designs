/* eslint-disable */
/* ============================================================
   CANON V1 — Ranked ledger
   ------------------------------------------------------------
   The canon as a numbered, scan-friendly ledger. Big rank
   numerals on the left, sleeve, title/artist/year/genre, and
   the curator who most-recently picked it. Editorial.
   ============================================================ */

function CanonV1() {
  const [open, setOpen] = useState(false);
  const visible = open ? CANON_DATA : CANON_DATA.slice(0, 8);

  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="Canon" onNav={() => {}} />

      {/* HERO */}
      <div style={{ padding: "120px var(--wimb-gutter) 80px", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${ALBUM_COVER_C})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(160px) saturate(0.4)",
          opacity: 0.22, transform: "scale(1.15)",
          zIndex: 0,
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(13,13,13,0.4) 0%, var(--wimb-bg-0) 100%)",
          zIndex: 1,
        }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: 900 }}>
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em", marginBottom: 32,
          }}>The canon · most-picked records · 989 episodes</div>
          <h1 style={{
            margin: 0, fontWeight: 400,
            fontSize: 88, lineHeight: "80px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
          }}>The records that everyone reaches for.</h1>
          <p style={{
            margin: "32px 0 0", maxWidth: 640,
            fontSize: 22, lineHeight: "30px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>
            Across fifteen years of Amoeba bags, certain records keep showing up. Not because we listed them — because the curators kept reaching for them. This is that list, ranked by pick count.
          </p>
        </div>
      </div>

      {/* LEDGER */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "64px var(--wimb-gutter) 96px",
      }}>
        {/* Column headers */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "80px 96px 1fr 120px 200px 80px",
          gap: 24, padding: "12px 0",
          borderBottom: "1px solid var(--wimb-line)",
          fontSize: 11, color: "var(--wimb-fg-3)",
          letterSpacing: "-0.010em",
        }}>
          <div>Rank</div>
          <div></div>
          <div>Record</div>
          <div>Year · Genre</div>
          <div>Top picker</div>
          <div style={{ textAlign: "right" }}>Picks</div>
        </div>

        {visible.map((r) => (
          <a key={r.rank}
             href="#"
             onClick={(e) => e.preventDefault()}
             style={{
               display: "grid",
               gridTemplateColumns: "80px 96px 1fr 120px 200px 80px",
               gap: 24, padding: "20px 0",
               alignItems: "center",
               borderBottom: "1px solid var(--wimb-line)",
               cursor: "pointer",
             }}
             onMouseEnter={(e) => e.currentTarget.style.background = "var(--wimb-bg-2)"}
             onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
          >
            <div style={{
              fontWeight: 400, fontSize: 56, lineHeight: "56px",
              letterSpacing: "-0.025em", color: "var(--wimb-fg-0)",
              fontVariantNumeric: "tabular-nums",
            }}>{String(r.rank).padStart(2, "0")}</div>

            <div style={{
              width: 80, height: 80, borderRadius: 3,
              background: `url(${ALBUM_COVER_C}) center / cover no-repeat`,
            }} />

            <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
              <div style={{
                fontWeight: 700, fontSize: 22, lineHeight: "24px",
                color: "var(--wimb-fg-0)", letterSpacing: "0.040px",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>{r.title}</div>
              <div style={{ fontSize: 16, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>{r.artist}</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 14, color: "var(--wimb-fg-1)", fontVariantNumeric: "tabular-nums" }}>{r.year}</div>
              <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>{r.genre}</div>
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "center", minWidth: 0 }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                backgroundImage: `url(${CURATOR_SM_C})`,
                backgroundSize: "cover", backgroundPosition: "center",
                flexShrink: 0,
              }} />
              <div style={{
                fontSize: 14, color: "var(--wimb-fg-1)", letterSpacing: "-0.010em",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>{r.top}</div>
            </div>

            <div style={{
              fontSize: 32, lineHeight: "32px",
              letterSpacing: "-0.020em",
              color: "var(--wimb-fg-0)",
              fontVariantNumeric: "tabular-nums",
              textAlign: "right",
            }}>{r.picks}<span style={{ fontSize: 14, color: "var(--wimb-fg-3)" }}>×</span></div>
          </a>
        ))}

        <div style={{ marginTop: 32 }}>
          {!open ? (
            <button onClick={() => setOpen(true)} style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 40, padding: "0 20px",
              background: "transparent", border: "1px solid var(--wimb-line)",
              borderRadius: 6, color: "var(--wimb-fg-1)", cursor: "pointer",
              fontFamily: "var(--wimb-font-sans)", fontSize: 14,
            }}>
              Show all 16 records
              <span style={{ color: "var(--wimb-fg-3)" }}>+8 more</span>
              <span style={{ marginLeft: 4 }}>↓</span>
            </button>
          ) : (
            <button onClick={() => setOpen(false)} style={{
              background: "transparent", border: "none", padding: 0,
              color: "var(--wimb-fg-3)", cursor: "pointer",
              fontFamily: "var(--wimb-font-sans)", fontSize: 12,
            }}>↑ Collapse</button>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

Object.assign(window, { CanonV1 });
