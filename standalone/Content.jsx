/* eslint-disable */
/* WIMB UI Kit — content components. */

/* ----------------------------------------------------------
   AlbumCard — flat / vinyl-out / vinyl-out-shadow variants.
---------------------------------------------------------- */
function AlbumCard({ variant = "default", cover, title, artist, year, picks, size = "sm", onClick = () => {} }) {
  const W = size === "lg" ? 430 : 200;
  const H = W; // square cover
  const rounded = variant !== "default";

  return (
    <div
      onClick={onClick}
      style={{
        width: W,
        display: "flex", flexDirection: "column", gap: 9,
        cursor: "pointer",
      }}
    >
      <div style={{
        position: "relative",
        width: W, height: H,
      }}>
        {rounded && (
          <div style={{
            position: "absolute",
            left: variant === "vinyl-shadow" ? 24 : 3,
            top: 3,
            width: W - 6, height: H - 6,
            borderRadius: "50%",
            background: "radial-gradient(circle, #0D0D0D 18%, #1C1C1C 19%, #1C1C1C 100%)",
            boxShadow: "inset 0 0 0 1px rgba(60,60,60,0.4)",
          }}>
            {/* grooves */}
            {[0.35, 0.5, 0.65, 0.8, 0.92].map((r, i) => (
              <div key={i} style={{
                position: "absolute",
                inset: `${(1 - r) * 50}%`,
                borderRadius: "50%",
                border: "1px solid rgba(60,60,60,0.35)",
              }} />
            ))}
            <div style={{
              position: "absolute", inset: "42%", borderRadius: "50%",
              background: "var(--wimb-fg-4)",
            }} />
          </div>
        )}
        {variant === "vinyl-shadow" && (
          <div style={{
            position: "absolute",
            left: 0, top: 0, width: W, height: H,
            boxShadow: "var(--wimb-shadow-vinyl)",
            borderRadius: 3,
            pointerEvents: "none",
          }} />
        )}
        <div style={{
          position: "absolute", left: 0, top: 0,
          width: W, height: H,
          borderRadius: 3,
          background: `url(${cover}) center / cover no-repeat`,
        }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{
            fontWeight: 700, fontSize: 12, lineHeight: "16px",
            color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }} title={title}>{title}</div>
          <div style={{
            fontSize: 12, lineHeight: "16px",
            color: "var(--wimb-fg-2)", letterSpacing: "-0.010em",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }} title={artist}>{artist}</div>
        </div>
        <div style={{ height: 1, background: "var(--wimb-line)" }} />
        <div style={{
          display: "flex", justifyContent: "space-between",
          fontSize: 12, lineHeight: "16px", color: "var(--wimb-fg-2)", letterSpacing: "-0.010em",
        }}>
          <span>{year}</span>
          <span>{picks}×</span>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------
   EpisodeCard — the featured "Random episode" / "Watch the
   episode" video card.
---------------------------------------------------------- */
function EpisodeCard({ thumb, curatorName, role, description, onWatch = () => {} }) {
  return (
    <div style={{
      display: "flex", gap: 32,
      background: "var(--wimb-bg-2)",
      borderRadius: 10,
      padding: 24,
      width: "100%",
      boxSizing: "border-box",
    }}>
      <div style={{
        width: 407, height: 229,
        borderRadius: 6,
        background: `url(${thumb}) center / cover no-repeat`,
        flexShrink: 0,
        position: "relative",
      }}>
        {/* play affordance */}
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: "50%",
            background: "rgba(13,13,13,0.6)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{
              width: 0, height: 0,
              borderLeft: "16px solid var(--wimb-fg-0)",
              borderTop: "10px solid transparent",
              borderBottom: "10px solid transparent",
              marginLeft: 4,
            }} />
          </div>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16, padding: "8px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{
              fontSize: 16, lineHeight: "24px",
              color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
            }}>{curatorName}</div>
            <div style={{
              fontWeight: 700, fontSize: 22, lineHeight: "28px",
              color: "var(--wimb-fg-0)", letterSpacing: "0.040px",
            }}>{role}</div>
          </div>
          <Button onClick={onWatch} arrow>Watch on Youtube</Button>
        </div>
        <div style={{
          fontSize: 16, lineHeight: "24px",
          color: "var(--wimb-fg-2)", letterSpacing: "-0.010em",
          maxWidth: 520,
        }}>{description}</div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------
   BrowseLinks — 3-up centered nav block.
---------------------------------------------------------- */
function BrowseLinks({ items, onPick = () => {} }) {
  return (
    <div style={{
      width: "100%",
      borderTop: "1px solid var(--wimb-line)",
      borderBottom: "1px solid var(--wimb-line)",
      padding: "32px var(--wimb-gutter)",
      display: "flex", gap: 32, justifyContent: "center", alignItems: "center",
      boxSizing: "border-box",
    }}>
      {items.map((it) => (
        <a key={it.title}
           href="#"
           onClick={(e) => { e.preventDefault(); onPick(it.title); }}
           style={{
             flex: 1, maxWidth: 280,
             display: "flex", flexDirection: "column", gap: 4,
             alignItems: "center", textAlign: "center",
           }}>
          <div style={{
            fontWeight: 700, fontSize: 16, lineHeight: "21px",
            color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
          }}>{it.title}</div>
          <div style={{
            fontSize: 16, lineHeight: 1,
            color: "var(--wimb-fg-2)", letterSpacing: "-0.010em",
          }}>{it.sub}</div>
        </a>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------
   SearchRail — inset bar under the header.
---------------------------------------------------------- */
function SearchRail({ placeholder = "Search 575 curators, 3,500 records…", value = "", onChange = () => {} }) {
  return (
    <div style={{
      width: "100%", boxSizing: "border-box",
      borderTop: "1px solid var(--wimb-line)",
      borderBottom: "1px solid var(--wimb-line)",
      background: "var(--wimb-bg-2)",
      padding: "12px var(--wimb-gutter)",
      display: "flex", alignItems: "center", gap: 12,
      color: "var(--wimb-fg-3)",
    }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="7"/>
        <path d="m20 20-3-3"/>
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1,
          background: "transparent", border: 0, outline: 0,
          color: "var(--wimb-fg-1)",
          fontFamily: "var(--wimb-font-sans)",
          fontSize: 14, letterSpacing: "-0.010em",
        }}
      />
      <div style={{ display: "flex", gap: 4, fontSize: 11, fontFamily: "var(--wimb-font-mono)" }}>
        <kbd style={{ border: "1px solid var(--wimb-line)", padding: "2px 6px", borderRadius: 4, color: "var(--wimb-fg-2)" }}>⌘</kbd>
        <kbd style={{ border: "1px solid var(--wimb-line)", padding: "2px 6px", borderRadius: 4, color: "var(--wimb-fg-2)" }}>K</kbd>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------
   Section — the bg-1 panel containing a content block.
---------------------------------------------------------- */
function Section({ children, padTop = 64, padBottom = 64 }) {
  return (
    <section style={{
      width: "100%", boxSizing: "border-box",
      background: "var(--wimb-bg-1)",
      borderTop: "1px solid var(--wimb-line)",
      borderBottom: "1px solid var(--wimb-line)",
      padding: `${padTop}px var(--wimb-gutter) ${padBottom}px`,
      display: "flex", flexDirection: "column", gap: 48,
    }}>{children}</section>
  );
}

function Eyebrow({ children }) {
  return (
    <h3 style={{
      margin: 0,
      fontWeight: 700, fontSize: 22, lineHeight: "24px",
      letterSpacing: "0.040px",
      color: "var(--wimb-fg-1)",
    }}>{children}</h3>
  );
}

Object.assign(window, { AlbumCard, EpisodeCard, BrowseLinks, SearchRail, Section, Eyebrow });
