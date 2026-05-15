/* eslint-disable */
/* ============================================================
   CuratorsBrowse — /curators
   ------------------------------------------------------------
   The archive's 575 pickers. Sections:
     1. Hero + search
     2. All curators — role filters + alphabet jumps + grouped list
     3. Continue
   ============================================================ */

const CURATOR_LG_CB  = "assets/images/curator-portrait-large.png";
const CURATOR_SM_CB  = "assets/images/curator-portrait.png";

/* ============================================================
   Avatar palette + helpers — each curator gets a stable
   monogram tile when we don't have a real photo. Palette pulls
   from the system's clay / cream / dark / taupe ramp so the
   wall reads as a single object, not a slot-machine.
   ============================================================ */
const AVATAR_PALETTES_CB = [
  { bg: "#7A6E62", fg: "#0D0D0D" },   // clay on dark
  { bg: "#F0ECE4", fg: "#2C2520" },   // cream
  { bg: "#3E342A", fg: "#F0ECE4" },   // deep brown
  { bg: "#A89A8A", fg: "#0D0D0D" },   // taupe
  { bg: "#1C1C1C", fg: "#7A6E62" },   // dark + clay
  { bg: "#DAD6CE", fg: "#3E342A" },   // off-white
  { bg: "#2C2520", fg: "#A89A8A" },   // espresso + taupe
  { bg: "#5A5550", fg: "#F0ECE4" },   // smoke
];

function initialsOf(name) {
  return name
    .split(/[\s.,]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function paletteFor(name) {
  // Stable hash from the name → palette index. Two letters of entropy
  // is plenty for 8 palettes and avoids two adjacent curators colliding.
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  return AVATAR_PALETTES_CB[Math.abs(h) % AVATAR_PALETTES_CB.length];
}

/* Known curators we actually have photography for — keyed by name.
   Everyone else renders as a monogram. Drop more entries here as
   real portraits arrive. */
const CURATOR_PHOTOS_CB = {
  "Bill Hader": CURATOR_SM_CB,
};

/* ----------------------------------------------------------
   CuratorAvatar — circular by default (used in the list view).
   `shape="square"` for the bento grid.  When a real photo
   exists, render it as cover; otherwise paint a monogram tile.
---------------------------------------------------------- */
function CuratorAvatar({ name, size = 40, shape = "circle", monoScale = 0.36, photo }) {
  const radius = shape === "circle" ? "50%" : 0;
  const src = photo || CURATOR_PHOTOS_CB[name];
  if (src) {
    return (
      <div style={{
        width: size, height: size,
        borderRadius: radius,
        backgroundImage: `url(${src})`,
        backgroundSize: "cover", backgroundPosition: "center",
        flexShrink: 0,
        border: shape === "circle" ? "1px solid var(--wimb-line)" : "none",
      }} />
    );
  }
  const p = paletteFor(name);
  return (
    <div style={{
      width: size, height: size,
      borderRadius: radius,
      background: p.bg, color: p.fg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "var(--wimb-font-sans)", fontWeight: 700,
      fontSize: Math.max(11, Math.round(size * monoScale)),
      letterSpacing: "-0.010em",
      lineHeight: 1,
      flexShrink: 0,
      border: shape === "circle" ? "1px solid var(--wimb-line)" : "none",
      userSelect: "none",
    }}>{initialsOf(name)}</div>
  );
}

/* ============================================================
   Dataset — 75 curators spread across the alphabet, each tagged
   with a role. Real names where possible; this is a fan archive
   so any name shown is illustrative of the archive's *shape*.
   ============================================================ */
const CURATORS_DATA = [
  // A
  { name: "Aphex Twin",                  role: "Musician",  picks: 5 },
  { name: "Alvvays",                     role: "Musician",  picks: 4 },
  { name: "Amyl and the Sniffers",       role: "Musician",  picks: 6 },
  { name: "Ali Shaheed Muhammad",        role: "DJ",        picks: 9 },
  { name: "Atmosphere",                  role: "Musician",  picks: 5 },
  { name: "Arooj Aftab",                 role: "Musician",  picks: 4 },
  { name: "Anne Litt",                   role: "DJ",        picks: 6 },
  { name: "Allen Stone",                 role: "Musician",  picks: 5 },
  { name: "Alex Winter",                 role: "Actor",     picks: 4 },
  { name: "Adam Freeland",               role: "DJ",        picks: 4 },
  { name: "Andrew McMahon",              role: "Musician",  picks: 5 },
  { name: "Andrew W.K.",                 role: "Musician",  picks: 11 },
  { name: "Arlo Parks",                  role: "Musician",  picks: 9 },
  { name: "Anthony Valadez",             role: "DJ",        picks: 8 },
  { name: "Axel Boman",                  role: "DJ",        picks: 5 },
  { name: "Aterciopelados",              role: "Musician",  picks: 4 },
  { name: "Ana Tijoux",                  role: "Musician",  picks: 5 },
  // B
  { name: "Bakar",                       role: "Musician",  picks: 4 },
  { name: "Best Coast",                  role: "Musician",  picks: 6 },
  { name: "Beach Fossils",               role: "Musician",  picks: 3 },
  { name: "Ben Kweller",                 role: "Musician",  picks: 4 },
  { name: "Ben Lee",                     role: "Musician",  picks: 5 },
  { name: "Bill Hader",                  role: "Actor",     picks: 7 },
  { name: "Bill Plympton",               role: "Filmmaker", picks: 5 },
  { name: "Billie Marten",               role: "Musician",  picks: 4 },
  { name: "Bishop Briggs",               role: "Musician",  picks: 5 },
  { name: "Black Pumas",                 role: "Musician",  picks: 8 },
  { name: "Black Country, New Road",     role: "Musician",  picks: 3 },
  { name: "Blitzen Trapper",             role: "Musician",  picks: 6 },
  { name: "Brittany Howard",             role: "Musician",  picks: 7 },
  { name: "Barry Zito",                  role: "Athlete",   picks: 3 },
  // C
  { name: "Caroline Polachek",           role: "Musician",  picks: 6 },
  { name: "Cass McCombs",                role: "Musician",  picks: 4 },
  { name: "Chuck D",                     role: "Musician",  picks: 8 },
  { name: "Courtney Barnett",            role: "Musician",  picks: 5 },
  { name: "Caribou",                     role: "Musician",  picks: 4 },
  // D
  { name: "Dawes",                       role: "Musician",  picks: 4 },
  { name: "DJ Premier",                  role: "DJ",        picks: 9 },
  { name: "David Cross",                 role: "Actor",     picks: 3 },
  { name: "Devendra Banhart",            role: "Musician",  picks: 5 },
  // E
  { name: "Earl Sweatshirt",             role: "Musician",  picks: 4 },
  { name: "Empress Of",                  role: "Musician",  picks: 3 },
  // F
  { name: "Father John Misty",           role: "Musician",  picks: 6 },
  { name: "Fiona Apple",                 role: "Musician",  picks: 8 },
  { name: "Floating Points",             role: "Musician",  picks: 5 },
  { name: "Four Tet",                    role: "Musician",  picks: 6 },
  // G
  { name: "Ghostface Killah",            role: "Musician",  picks: 5 },
  { name: "Glen Hansard",                role: "Musician",  picks: 4 },
  // H
  { name: "Haim",                        role: "Musician",  picks: 5 },
  { name: "Helado Negro",                role: "Musician",  picks: 4 },
  // I
  { name: "Iggy Pop",                    role: "Musician",  picks: 7 },
  { name: "Iron & Wine",                 role: "Musician",  picks: 4 },
  // J
  { name: "Janelle Monáe",               role: "Musician",  picks: 7 },
  { name: "Jenny Lewis",                 role: "Musician",  picks: 5 },
  { name: "J Mascis",                    role: "Musician",  picks: 5 },
  { name: "John Cale",                   role: "Musician",  picks: 6 },
  // K
  { name: "Kamasi Washington",           role: "Musician",  picks: 7 },
  { name: "Kim Gordon",                  role: "Musician",  picks: 6 },
  { name: "Kurt Vile",                   role: "Musician",  picks: 5 },
  // L
  { name: "LCD Soundsystem",             role: "Musician",  picks: 6 },
  { name: "Laura Marling",               role: "Musician",  picks: 4 },
  // M
  { name: "Mac DeMarco",                 role: "Musician",  picks: 5 },
  { name: "Madlib",                      role: "Musician",  picks: 8 },
  { name: "Mitski",                      role: "Musician",  picks: 6 },
  { name: "Modest Mouse",                role: "Musician",  picks: 4 },
  // N
  { name: "Neko Case",                   role: "Musician",  picks: 5 },
  { name: "Nick Cave",                   role: "Musician",  picks: 7 },
  // O
  { name: "Of Monsters and Men",         role: "Musician",  picks: 3 },
  { name: "Oneohtrix Point Never",       role: "Musician",  picks: 4 },
  // P
  { name: "Patti Smith",                 role: "Musician",  picks: 9 },
  { name: "Phoebe Bridgers",             role: "Musician",  picks: 6 },
  { name: "Perfume Genius",              role: "Musician",  picks: 5 },
  { name: "Pharrell Williams",           role: "Musician",  picks: 6 },
  // Q
  { name: "Quasi",                       role: "Musician",  picks: 3 },
  // R
  { name: "Robyn",                       role: "Musician",  picks: 6 },
  { name: "Robert Plant",                role: "Musician",  picks: 7 },
  { name: "Run the Jewels",              role: "Musician",  picks: 5 },
  // S
  { name: "St. Vincent",                 role: "Musician",  picks: 7 },
  { name: "Sharon Van Etten",            role: "Musician",  picks: 5 },
  { name: "Soccer Mommy",                role: "Musician",  picks: 4 },
  { name: "Sufjan Stevens",              role: "Musician",  picks: 6 },
  // T
  { name: "Thom Yorke",                  role: "Musician",  picks: 8 },
  { name: "Tame Impala",                 role: "Musician",  picks: 5 },
  { name: "Toro y Moi",                  role: "Musician",  picks: 4 },
  { name: "Tyler, the Creator",          role: "Musician",  picks: 6 },
  // U
  { name: "Unknown Mortal Orchestra",    role: "Musician",  picks: 4 },
  // V
  { name: "Vampire Weekend",             role: "Musician",  picks: 5 },
  { name: "Vince Staples",               role: "Musician",  picks: 5 },
  // W
  { name: "Wilco",                       role: "Musician",  picks: 7 },
  { name: "Willie Nelson",               role: "Musician",  picks: 5 },
  // X
  { name: "Xenia Rubinos",               role: "Musician",  picks: 3 },
  // Y
  { name: "Yo La Tengo",                 role: "Musician",  picks: 8 },
  { name: "Yves Tumor",                  role: "Musician",  picks: 5 },
  // Z
  { name: "Zola Jesus",                  role: "Musician",  picks: 4 },
];

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/* Pre-compute role list */
const ROLES_CB = (() => {
  const m = new Map();
  CURATORS_DATA.forEach((c) => m.set(c.role, (m.get(c.role) || 0) + 1));
  return [...m.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
})();

const ROLE_LABELS = {
  Musician: "Musicians", Actor: "Actors", Filmmaker: "Filmmakers",
  Athlete: "Athletes", DJ: "DJs", Writer: "Writers",
};

function firstLetter(name) {
  const m = name.match(/[A-Za-z]/);
  return m ? m[0].toUpperCase() : "#";
}

/* ============================================================
   CuratorBento — full-width image wall of all pickers.
   ------------------------------------------------------------
   Inspired by https://wimb.sooon.live/pickers — a tight CSS
   Grid of equal-sized tiles. A few "hero" tiles double up
   (2×2) to break the rhythm. Each tile shows the picker's
   face (real photo when we have one, monogram otherwise),
   with the name laid over a soft bottom gradient.
   ============================================================ */
function CuratorBento({ curators, hrefFor }) {
  // Deterministic pick: any curator with a real photo is a hero;
  // additionally, the top 8 by pick-count expand to 2×2.
  const sorted = [...curators];
  const heroSet = new Set();
  Object.keys(CURATOR_PHOTOS_CB).forEach((n) => heroSet.add(n));
  sorted
    .slice()
    .sort((a, b) => b.picks - a.picks)
    .slice(0, 6)
    .forEach((c) => heroSet.add(c.name));

  return (
    <div style={{
      // Full-bleed: cancel the section's own gutter
      width: "100%",
      borderTop: "1px solid var(--wimb-line)",
      borderBottom: "1px solid var(--wimb-line)",
      background: "var(--wimb-bg-0)",
    }}>
      <div style={{
        display: "grid",
        // 8 columns at desktop, gracefully fewer below
        gridTemplateColumns: "repeat(8, 1fr)",
        gridAutoRows: "1fr",
        gridAutoFlow: "dense",
        gap: 1,
        background: "var(--wimb-line)",
      }}>
        {curators.map((c) => {
          const isHero = heroSet.has(c.name);
          const photo = CURATOR_PHOTOS_CB[c.name];
          const p = paletteFor(c.name);
          return (
            <a
              key={c.name + c.role}
              href={(hrefFor && hrefFor(c.name)) || "#"}
              onClick={(e) => { if (!hrefFor || hrefFor(c.name) === "#") e.preventDefault(); }}
              style={{
                gridColumn: isHero ? "span 2" : "span 1",
                gridRow:    isHero ? "span 2" : "span 1",
                aspectRatio: "1 / 1",
                position: "relative",
                overflow: "hidden",
                background: photo ? "var(--wimb-bg-1)" : p.bg,
                color: photo ? "var(--wimb-fg-0)" : p.fg,
                textDecoration: "none",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                const o = e.currentTarget.querySelector("[data-bento-overlay]");
                if (o) o.style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                const o = e.currentTarget.querySelector("[data-bento-overlay]");
                if (o) o.style.opacity = "0";
              }}
            >
              {photo ? (
                <div style={{
                  position: "absolute", inset: 0,
                  backgroundImage: `url(${photo})`,
                  backgroundSize: "cover", backgroundPosition: "center",
                  transition: "transform 600ms cubic-bezier(0.2,0,0.2,1)",
                }} />
              ) : (
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--wimb-font-sans)", fontWeight: 700,
                  fontSize: isHero ? "min(28%, 96px)" : "min(34%, 56px)",
                  letterSpacing: "-0.015em",
                  lineHeight: 1,
                  userSelect: "none",
                  color: p.fg,
                }}>
                  {initialsOf(c.name)}
                </div>
              )}

              {/* Permanent bottom gradient — keeps the name legible on photos */}
              <div style={{
                position: "absolute", left: 0, right: 0, bottom: 0,
                height: isHero ? "55%" : "60%",
                background: photo
                  ? "linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(13,13,13,0.85) 100%)"
                  : "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.30) 100%)",
                pointerEvents: "none",
              }} />

              {/* Hover overlay — reveals role + pick count */}
              <div data-bento-overlay style={{
                position: "absolute", inset: 0,
                background: "rgba(13,13,13,0.55)",
                opacity: 0,
                transition: "opacity 180ms ease",
                display: "flex", flexDirection: "column", justifyContent: "flex-end",
                padding: isHero ? 24 : 14,
                pointerEvents: "none",
              }}>
                <div style={{
                  fontSize: 11, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                  marginBottom: 4,
                }}>{c.role} · {c.picks}× picked</div>
              </div>

              {/* Always-on name caption */}
              <div style={{
                position: "absolute", left: 0, right: 0, bottom: 0,
                padding: isHero ? "20px 24px" : "10px 14px",
                fontFamily: "var(--wimb-font-sans)",
                fontWeight: 700,
                fontSize: isHero ? 22 : 13,
                lineHeight: isHero ? "26px" : "16px",
                letterSpacing: "-0.012em",
                color: photo ? "var(--wimb-fg-0)" : p.fg,
                textShadow: photo ? "0 1px 2px rgba(0,0,0,0.5)" : "none",
                whiteSpace: "normal",
                wordBreak: "break-word",
                textWrap: "balance",
              }}>{c.name}</div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   The page
   ============================================================ */
/* Where each curator's detail page lives. Only Bill Hader has a
   real page right now; everyone else falls back to "#". */
const CURATOR_PAGES_CB = {
  "Bill Hader": "Curator page - Bill Hader.html",
};

function curatorHref(name) {
  return CURATOR_PAGES_CB[name] || "#";
}

function CuratorsBrowse() {
  const [q, setQ] = useState("");
  const [role, setRole] = useState("All");
  const [view, setView] = useState("list");   // "list" | "grid"

  // Apply filters
  const filtered = useMemo(() => {
    const nq = q.trim().toLowerCase();
    return CURATORS_DATA.filter((c) =>
      (role === "All" || c.role === role) &&
      (nq === "" || c.name.toLowerCase().includes(nq))
    );
  }, [q, role]);

  // Letter buckets
  const byLetter = useMemo(() => {
    const m = new Map();
    filtered.forEach((c) => {
      const L = firstLetter(c.name);
      if (!m.has(L)) m.set(L, []);
      m.get(L).push(c);
    });
    // Sort each letter group alphabetically
    m.forEach((arr) => arr.sort((a, b) => a.name.localeCompare(b.name)));
    return m;
  }, [filtered]);

  const activeLetters = LETTERS.filter((L) => byLetter.has(L));

  // Jump to a letter's section (smooth scroll)
  const jump = (L) => {
    const el = document.getElementById(`curator-letter-${L}`);
    if (el) {
      // Account for sticky chrome (header ~64 + sticky bar ~56)
      const y = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="Curators" />

      {/* ================== HERO ================== */}
      <div style={{ position: "relative", padding: "96px var(--wimb-gutter) 64px", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${CURATOR_LG_CB})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(180px) saturate(0.35)",
          opacity: 0.28, transform: "scale(1.15)",
          zIndex: 0,
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(13,13,13,0.3) 0%, var(--wimb-bg-0) 100%)",
          zIndex: 1,
        }} />

        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
            marginBottom: 32,
          }}>The archive · all pickers</div>

          <h1 style={{
            margin: 0, fontWeight: 400,
            fontSize: 120, lineHeight: "108px",
            letterSpacing: "-0.025em", color: "var(--wimb-fg-0)",
          }}>575 curators.</h1>

          <p style={{
            margin: "32px 0 0", maxWidth: 720,
            fontSize: 22, lineHeight: "30px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>
            Musicians, actors, filmmakers, athletes, DJs — every person who ever walked into Amoeba on camera and unpacked a bag. Filter the room, jump alphabetically, or search by name.
          </p>

          {/* Stat strip */}
          <div style={{
            marginTop: 56,
            display: "grid", gridTemplateColumns: "repeat(4, max-content)", gap: 64,
            borderTop: "1px solid var(--wimb-line)", paddingTop: 24,
          }}>
            {[
              { k: "Curators",       v: "575"  },
              { k: "Episodes",       v: "989"  },
              { k: "Total picks",    v: "5,300+" },
              { k: "Professions",    v: ROLES_CB.length },
            ].map((s) => (
              <div key={s.k} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>{s.k}</div>
                <div style={{ fontWeight: 700, fontSize: 32, color: "var(--wimb-fg-0)", letterSpacing: "-0.015em" }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================== ALL CURATORS ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
      }}>
        {/* Section heading — sits inside the section's padding */}
        <div style={{ padding: "80px var(--wimb-gutter) 32px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <Eyebrow>All curators</Eyebrow>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>
              {view === "grid"
                ? `${CURATORS_DATA.length} pickers · grid view`
                : `${filtered.length} ${role !== "All" ? (ROLE_LABELS[role] || role) : "names"}${q ? ` matching "${q}"` : ""}`}
            </div>
            <div style={{ flex: 1 }} />
            {/* View toggle — segmented control */}
            <div style={{
              display: "inline-flex",
              background: "var(--wimb-bg-2)",
              border: "1px solid var(--wimb-line)",
              borderRadius: 9999,
              padding: 2,
            }}>
              {[
                { k: "list", label: "List" },
                { k: "grid", label: "Grid" },
              ].map((opt) => {
                const on = view === opt.k;
                return (
                  <button key={opt.k} onClick={() => setView(opt.k)}
                    style={{
                      height: 30, padding: "0 16px", borderRadius: 9999,
                      background: on ? "var(--wimb-fg-0)" : "transparent",
                      color: on ? "var(--wimb-bg-0)" : "var(--wimb-fg-1)",
                      border: "none", cursor: "pointer",
                      fontFamily: "var(--wimb-font-sans)", fontSize: 13, fontWeight: 700,
                      letterSpacing: "-0.010em",
                    }}>{opt.label}</button>
                );
              })}
            </div>
          </div>
        </div>

        {view === "grid" ? (
          <CuratorBento curators={CURATORS_DATA} hrefFor={curatorHref} />
        ) : (
        <React.Fragment>

        {/* Sticky filter bar — role chips + search */}
        <div style={{
          position: "sticky", top: 64, zIndex: 8,
          background: "var(--wimb-bg-1)",
          borderTop: "1px solid var(--wimb-line)",
          borderBottom: "1px solid var(--wimb-line)",
          padding: "16px var(--wimb-gutter)",
          display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
        }}>
          {/* Role chips */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[{ name: "All", count: CURATORS_DATA.length }, ...ROLES_CB].map((r) => {
              const active = role === r.name;
              return (
                <button key={r.name} onClick={() => setRole(r.name)} style={{
                  height: 32, padding: "0 14px", borderRadius: 9999,
                  background: active ? "var(--wimb-fg-0)" : "transparent",
                  color: active ? "var(--wimb-bg-0)" : "var(--wimb-fg-1)",
                  border: active ? "none" : "1px solid var(--wimb-line)",
                  cursor: "pointer",
                  fontFamily: "var(--wimb-font-sans)", fontSize: 12,
                  letterSpacing: "-0.010em", fontWeight: 700,
                  display: "inline-flex", alignItems: "center", gap: 6,
                }}>
                  {r.name === "All" ? "All curators" : (ROLE_LABELS[r.name] || r.name + "s")}
                  <span style={{
                    fontSize: 10, fontFamily: "var(--wimb-font-mono)",
                    color: active ? "var(--wimb-bg-0)" : "var(--wimb-fg-3)",
                    opacity: 0.7,
                  }}>{r.count}</span>
                </button>
              );
            })}
          </div>

          <div style={{ flex: 1 }} />

          {/* Search */}
          <div style={{
            minWidth: 260,
            background: "var(--wimb-bg-2)",
            border: "1px solid var(--wimb-line)",
            borderRadius: 9999,
            padding: "0 8px 0 14px",
            height: 32,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--wimb-fg-3)" strokeWidth="2">
              <circle cx="11" cy="11" r="7"/>
              <path d="m20 20-3-3"/>
            </svg>
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name…"
              style={{
                flex: 1, background: "transparent", border: 0, outline: 0,
                color: "var(--wimb-fg-0)",
                fontFamily: "var(--wimb-font-sans)",
                fontSize: 13, letterSpacing: "-0.010em",
              }}
            />
            {q && (
              <button onClick={() => setQ("")} style={{
                background: "transparent", border: "none", color: "var(--wimb-fg-3)",
                cursor: "pointer", fontSize: 14, padding: "0 4px",
              }}>×</button>
            )}
          </div>
        </div>

        {/* Alphabet jump strip */}
        <div style={{
          padding: "16px var(--wimb-gutter)",
          borderBottom: "1px solid var(--wimb-line)",
          display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
        }}>
          <span style={{
            fontSize: 11, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
            marginRight: 8,
          }}>Jump to</span>
          {LETTERS.map((L) => {
            const has = byLetter.has(L);
            return (
              <button
                key={L}
                onClick={() => has && jump(L)}
                disabled={!has}
                style={{
                  background: "transparent", border: "none", padding: "4px 2px",
                  fontFamily: "var(--wimb-font-sans)",
                  fontSize: 14, fontWeight: 700,
                  letterSpacing: "-0.010em",
                  color: has ? "var(--wimb-fg-0)" : "var(--wimb-fg-3)",
                  opacity: has ? 1 : 0.3,
                  cursor: has ? "pointer" : "default",
                  fontVariantNumeric: "tabular-nums",
                  transition: "color 120ms ease",
                  textDecoration: has ? "none" : "none",
                }}
                onMouseEnter={(e) => { if (has) e.currentTarget.style.color = "var(--wimb-fg-4)"; }}
                onMouseLeave={(e) => { if (has) e.currentTarget.style.color = "var(--wimb-fg-0)"; }}
              >{L}</button>
            );
          })}
        </div>

        {/* The grouped list */}
        <div style={{ padding: "32px var(--wimb-gutter) 96px" }}>
          {filtered.length === 0 && (
            <div style={{
              padding: "64px 0",
              fontSize: 22, color: "var(--wimb-fg-3)",
              letterSpacing: "-0.010em",
            }}>
              No curators match {q ? `"${q}"` : ""} {role !== "All" ? `in ${ROLE_LABELS[role] || role}` : ""}.
            </div>
          )}

          {activeLetters.map((L) => {
            const items = byLetter.get(L);
            return (
              <div key={L}
                id={`curator-letter-${L}`}
                style={{
                  scrollMarginTop: 140,
                  display: "grid",
                  gridTemplateColumns: "80px 1fr",
                  gap: 32,
                  padding: "32px 0",
                  borderBottom: "1px solid var(--wimb-line)",
                }}>
                <div style={{
                  fontWeight: 400, fontSize: 64, lineHeight: "64px",
                  letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
                  fontVariantNumeric: "tabular-nums",
                  position: "sticky", top: 180, alignSelf: "flex-start",
                }}>{L}</div>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  columnGap: 48,
                }}>
                  {items.map((c) => (
                    <a key={c.name + c.role} href={curatorHref(c.name)}
                       onClick={(e) => { if (curatorHref(c.name) === "#") e.preventDefault(); }}
                       style={{
                         display: "flex", alignItems: "center",
                         padding: "10px 0", gap: 16,
                         borderBottom: "1px solid var(--wimb-line)",
                         cursor: "pointer",
                         transition: "color 120ms ease",
                         textDecoration: "none", color: "inherit",
                       }}
                       onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
                       onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                    >
                      <CuratorAvatar name={c.name} size={40} />
                      <div style={{
                        flex: 1, minWidth: 0,
                        fontSize: 22, lineHeight: "28px",
                        letterSpacing: "-0.015em",
                        color: "var(--wimb-fg-0)",
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                      }}>{c.name}</div>
                      <div style={{
                        fontSize: 11, color: "var(--wimb-fg-3)",
                        letterSpacing: "-0.010em",
                        flexShrink: 0,
                      }}>{c.role}</div>
                      <div style={{
                        fontSize: 12, color: "var(--wimb-fg-2)",
                        letterSpacing: "-0.010em",
                        fontVariantNumeric: "tabular-nums",
                        flexShrink: 0, minWidth: 50, textAlign: "right",
                      }}>{c.picks}× picked</div>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        </React.Fragment>
        )}
      </section>

      {/* ================== CONTINUE IN THE ARCHIVE ================== */}
      <section style={{ padding: "96px var(--wimb-gutter)" }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 16, textAlign: "center",
        }}>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>Continue in the archive</div>
          <h2 style={{
            margin: 0, fontWeight: 400,
            fontSize: 56, lineHeight: "60px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
          }}>One bag at a time.</h2>
          <p style={{
            margin: "8px 0 0", maxWidth: 480,
            fontSize: 16, lineHeight: "24px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>The curators are the engine of this archive. Pick one, find their picks, follow the threads.</p>

          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <a href="Albums browse page.html" style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 24px",
              background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)",
              border: "none", borderRadius: 9999,
              fontFamily: "var(--wimb-font-sans)", fontSize: 14, fontWeight: 700,
              letterSpacing: "-0.010em", cursor: "pointer",
            }}>Browse 3,500 records →</a>
            <a href="Canon page.html" style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 20px",
              background: "transparent", color: "var(--wimb-fg-0)",
              border: "1px solid var(--wimb-line)", borderRadius: 9999,
              fontFamily: "var(--wimb-font-sans)", fontSize: 14,
              letterSpacing: "-0.010em", cursor: "pointer",
            }}>See the canon →</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

Object.assign(window, { CuratorsBrowse });
