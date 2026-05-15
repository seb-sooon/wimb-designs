/* eslint-disable */
/* ============================================================
   AlbumsBrowse — the /albums browse page.
   ------------------------------------------------------------
   Designed for stumbling. The page is a stack of distinct
   browsing modes, each with its own rhythm, so a visitor can
   leave by any one of them:

     1. Hero + inline search
     2. Editor's pick — one record, hero treatment
     3. Browse by genre — crate tiles (stacked covers)
     4. Themed shelves — horizontal scrollers
     5. Browse by decade — era strip
     6. Stumble — one random record, vinyl peek
     7. Closing — back to the archive

   Every album card links to the album-page prototype.
   ============================================================ */

const ALBUM_COVER_AB = "assets/images/album-abbey-road.png";
const CURATOR_SM_AB  = "assets/images/curator-portrait.png";

/* ============================================================
   Data — ~30 records spread across genres / decades.
   `picks` is the number of curators who reached for this record.
   `featured` = picker quote when we want one (editor's pick etc).
   ============================================================ */
const RECORDS_AB = [
  { title: "Kind of Blue",                        artist: "Miles Davis",            year: 1959, genre: "Jazz",          picks: 8 },
  { title: "Pet Sounds",                          artist: "The Beach Boys",         year: 1966, genre: "Pop",           picks: 7 },
  { title: "Hounds of Love",                      artist: "Kate Bush",              year: 1985, genre: "Art pop",       picks: 6 },
  { title: "OK Computer",                         artist: "Radiohead",              year: 1997, genre: "Rock",          picks: 6 },
  { title: "Bitches Brew",                        artist: "Miles Davis",            year: 1970, genre: "Jazz fusion",   picks: 5 },
  { title: "Selected Ambient Works 85–92",        artist: "Aphex Twin",             year: 1992, genre: "Electronic",    picks: 5 },
  { title: "The Low End Theory",                  artist: "A Tribe Called Quest",   year: 1991, genre: "Hip-hop",       picks: 4 },
  { title: "Abbey Road",                          artist: "The Beatles",            year: 1969, genre: "Rock",          picks: 4 },
  { title: "Aja",                                 artist: "Steely Dan",             year: 1977, genre: "Jazz rock",     picks: 4 },
  { title: "Ziggy Stardust",                      artist: "David Bowie",            year: 1972, genre: "Rock",          picks: 4 },
  { title: "Amnesiac",                            artist: "Radiohead",              year: 2001, genre: "Rock",          picks: 3 },
  { title: "Journey in Satchidananda",            artist: "Alice Coltrane",         year: 1971, genre: "Jazz",          picks: 3 },
  { title: "King Tubbys Meets Rockers Uptown",    artist: "Augustus Pablo",         year: 1976, genre: "Dub",           picks: 3 },
  { title: "Tender Buttons",                      artist: "Broadcast",              year: 2005, genre: "Electronic",    picks: 2 },
  { title: "In the Aeroplane Over the Sea",       artist: "Neutral Milk Hotel",     year: 1998, genre: "Indie folk",    picks: 2 },
  { title: "3 Feet High and Rising",              artist: "De La Soul",             year: 1989, genre: "Hip-hop",       picks: 3 },
  { title: "Madvillainy",                         artist: "Madvillain",             year: 2004, genre: "Hip-hop",       picks: 4 },
  { title: "Loveless",                            artist: "My Bloody Valentine",    year: 1991, genre: "Shoegaze",      picks: 5 },
  { title: "Innervisions",                        artist: "Stevie Wonder",          year: 1973, genre: "Soul",          picks: 5 },
  { title: "What's Going On",                     artist: "Marvin Gaye",            year: 1971, genre: "Soul",          picks: 6 },
  { title: "Songs in the Key of Life",            artist: "Stevie Wonder",          year: 1976, genre: "Soul",          picks: 4 },
  { title: "Discovery",                           artist: "Daft Punk",              year: 2001, genre: "Electronic",    picks: 3 },
  { title: "Lemonade",                            artist: "Beyoncé",                year: 2016, genre: "R&B",           picks: 3 },
  { title: "To Pimp a Butterfly",                 artist: "Kendrick Lamar",         year: 2015, genre: "Hip-hop",       picks: 5 },
  { title: "Fetch the Bolt Cutters",              artist: "Fiona Apple",            year: 2020, genre: "Indie",         picks: 4 },
  { title: "A Love Supreme",                      artist: "John Coltrane",          year: 1965, genre: "Jazz",          picks: 6 },
  { title: "Music for 18 Musicians",              artist: "Steve Reich",            year: 1978, genre: "Minimalism",    picks: 3 },
  { title: "Endtroducing.....",                   artist: "DJ Shadow",              year: 1996, genre: "Trip-hop",      picks: 4 },
  { title: "Untrue",                              artist: "Burial",                 year: 2007, genre: "Electronic",    picks: 4 },
  { title: "Live",                                artist: "Bad Brains",             year: 1988, genre: "Hardcore",      picks: 2 },
  { title: "Saturation",                          artist: "BROCKHAMPTON",           year: 2017, genre: "Hip-hop",       picks: 2 },
  { title: "Trout Mask Replica",                  artist: "Captain Beefheart",      year: 1969, genre: "Avant-garde",   picks: 2 },
  { title: "Maggot Brain",                        artist: "Funkadelic",             year: 1971, genre: "Funk",          picks: 3 },
];

/* Genre rollups — name + records-in-genre + a couple of represented artists */
function rollupGenres(rs) {
  const map = new Map();
  rs.forEach((r) => {
    if (!map.has(r.genre)) map.set(r.genre, { name: r.genre, records: [] });
    map.get(r.genre).records.push(r);
  });
  return [...map.values()]
    .map((g) => ({ ...g, count: g.records.length }))
    .sort((a, b) => b.count - a.count);
}

const GENRES_AB = rollupGenres(RECORDS_AB);

const DECADES_AB = [
  { label: "1950s", from: 1950, to: 1959 },
  { label: "1960s", from: 1960, to: 1969 },
  { label: "1970s", from: 1970, to: 1979 },
  { label: "1980s", from: 1980, to: 1989 },
  { label: "1990s", from: 1990, to: 1999 },
  { label: "2000s", from: 2000, to: 2009 },
  { label: "2010s", from: 2010, to: 2019 },
  { label: "2020s", from: 2020, to: 2029 },
];

function countByDecade(d) {
  return RECORDS_AB.filter((r) => r.year >= d.from && r.year <= d.to).length;
}

/* Synthetic sleeve palettes — for the back layers of a genre pile.
   Each is a minimalist sleeve: solid color + a circular vinyl label
   peeking through. Reads like a Reid Miles / Manfred Eicher cover. */
const SLEEVE_PALETTES_AB = [
  { bg: "#F0ECE4", label: "#1C1C1C", hole: "#F0ECE4" },  // cream
  { bg: "#7A6E62", label: "#0D0D0D", hole: "#7A6E62" },  // clay
  { bg: "#1C1C1C", label: "#F0ECE4", hole: "#1C1C1C" },  // dark
  { bg: "#DAD6CE", label: "#3E342A", hole: "#DAD6CE" },  // off-white
  { bg: "#3E342A", label: "#F0ECE4", hole: "#3E342A" },  // deep brown
  { bg: "#A89A8A", label: "#0D0D0D", hole: "#A89A8A" },  // taupe
  { bg: "#2C2520", label: "#7A6E62", hole: "#2C2520" },  // espresso + clay
];

/* A single synthetic sleeve. variant selects a layout:
   0 = centered vinyl label, 1 = off-center label, 2 = stripe band. */
function SyntheticSleeve({ palette, variant = 0 }) {
  const labelStyle = {
    position: "absolute", borderRadius: "50%", background: palette.label,
  };
  const holeStyle = {
    position: "absolute", inset: "42%", borderRadius: "50%", background: palette.hole,
  };
  return (
    <div style={{
      width: "100%", height: "100%",
      background: palette.bg,
      borderRadius: 3,
      position: "relative",
      overflow: "hidden",
    }}>
      {variant === 0 && (
        <>
          <div style={{ ...labelStyle, left: "20%", top: "20%", width: "60%", height: "60%" }}>
            <div style={holeStyle} />
          </div>
        </>
      )}
      {variant === 1 && (
        <>
          <div style={{
            position: "absolute", left: 0, right: 0, top: "8%",
            textAlign: "center",
            fontFamily: "var(--wimb-font-display)", fontSize: 14,
            color: palette.label, opacity: 0.85, letterSpacing: "0.02em",
          }}>○</div>
          <div style={{ ...labelStyle, left: "15%", top: "55%", width: "55%", height: "55%" }}>
            <div style={holeStyle} />
          </div>
        </>
      )}
      {variant === 2 && (
        <>
          <div style={{
            position: "absolute", left: 0, right: 0, top: "44%", height: "12%",
            background: palette.label, opacity: 0.9,
          }} />
          <div style={{
            position: "absolute", left: "8%", top: "10%",
            fontSize: 10, color: palette.label, opacity: 0.5,
            letterSpacing: "-0.010em",
            fontFamily: "var(--wimb-font-sans)",
          }}>LP</div>
        </>
      )}
    </div>
  );
}

/* ============================================================
   Genre crate tile — a stack of 4 sleeves obviously fanned in
   a pile. Front sleeve = the real cover. Back sleeves use
   distinct synthetic palettes. Hover fans them out more.
   ============================================================ */
function GenreCrate({ g, onGo }) {
  const [hov, setHov] = useState(false);
  const seed = g.name.charCodeAt(0) + g.name.length;

  // 4 layers; order is back-to-front. The last (real cover) sits on top.
  const layers = [
    { offset: -2, palIdx: (seed + 0) % SLEEVE_PALETTES_AB.length, variant: 1, isReal: false },
    { offset:  2, palIdx: (seed + 1) % SLEEVE_PALETTES_AB.length, variant: 2, isReal: false },
    { offset: -1, palIdx: (seed + 3) % SLEEVE_PALETTES_AB.length, variant: 0, isReal: false },
    { offset:  0, palIdx: -1,                                     variant: 0, isReal: true  },
  ];

  return (
    <a href="#" onClick={(e) => { e.preventDefault(); onGo && onGo(g.name); }}
       onMouseEnter={() => setHov(true)}
       onMouseLeave={() => setHov(false)}
       style={{
         position: "relative", display: "block", cursor: "pointer",
         padding: 20, paddingTop: 24,
         background: "var(--wimb-bg-2)",
         border: "1px solid var(--wimb-line)",
         borderRadius: 6,
         transition: "border-color 200ms ease",
         borderColor: hov ? "var(--wimb-line-strong)" : "var(--wimb-line)",
         overflow: "hidden",
       }}>
      {/* The pile */}
      <div style={{
        position: "relative", width: "100%", aspectRatio: "1/1",
        marginBottom: 28, marginTop: 4,
      }}>
        {layers.map((L, i) => {
          const o = L.offset;
          const tx_rest = o * 16;
          const ty_rest = -Math.abs(o) * 4;
          const rot_rest = o * 4;
          const tx_hov = o * 38;
          const ty_hov = -Math.abs(o) * 12;
          const rot_hov = o * 9;
          const tx = hov ? tx_hov : tx_rest;
          const ty = hov ? ty_hov : ty_rest;
          const rot = hov ? rot_hov : rot_rest;
          return (
            <div key={i} style={{
              position: "absolute", inset: 0,
              transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg)`,
              transition: "transform 320ms cubic-bezier(0.2,0,0.2,1)",
              borderRadius: 3,
              boxShadow: L.isReal
                ? "0 12px 32px rgba(0,0,0,0.5)"
                : "0 6px 18px rgba(0,0,0,0.45)",
            }}>
              {L.isReal
                ? <div style={{
                    width: "100%", height: "100%", borderRadius: 3,
                    background: `url(${ALBUM_COVER_AB}) center / cover no-repeat`,
                  }} />
                : <SyntheticSleeve palette={SLEEVE_PALETTES_AB[L.palIdx]} variant={L.variant} />
              }
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{
          fontWeight: 700, fontSize: 22, lineHeight: "24px",
          color: "var(--wimb-fg-0)", letterSpacing: "0.040px",
        }}>{g.name}</div>
        <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>
          {g.count} records
        </div>
        <div style={{ fontSize: 12, color: "var(--wimb-fg-2)", marginTop: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {g.records.slice(0, 3).map((r) => r.artist).join(" · ")}
        </div>
      </div>

      <div style={{
        position: "absolute", right: 16, top: 20,
        opacity: hov ? 1 : 0,
        transition: "opacity 200ms ease",
        fontSize: 16, color: "var(--wimb-fg-0)",
      }}>→</div>
    </a>
  );
}

/* ============================================================
   Shelf — horizontal scroller of AlbumCards (snaps).
   ============================================================ */
function Shelf({ title, subtitle, items, onGoAll }) {
  const ref = useRef(null);
  const scroll = (dir) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
        <Eyebrow>{title}</Eyebrow>
        <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>{subtitle}</div>
        <div style={{ flex: 1 }} />
        <a onClick={onGoAll} style={{ fontSize: 14, color: "var(--wimb-fg-1)", letterSpacing: "-0.010em", cursor: "pointer" }}>See all →</a>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={() => scroll(-1)} aria-label="Scroll left" style={shelfArrowStyle}>←</button>
          <button onClick={() => scroll(1)}  aria-label="Scroll right" style={shelfArrowStyle}>→</button>
        </div>
      </div>
      <div ref={ref} style={{
        display: "flex", gap: 32,
        overflowX: "auto", overflowY: "hidden",
        scrollSnapType: "x mandatory",
        scrollbarWidth: "none",
        paddingBottom: 8,
        marginLeft: "calc(-1 * var(--wimb-gutter))",
        marginRight: "calc(-1 * var(--wimb-gutter))",
        paddingLeft: "var(--wimb-gutter)",
        paddingRight: "var(--wimb-gutter)",
      }}>
        {items.map((r) => (
          <div key={r.title} style={{ scrollSnapAlign: "start", flexShrink: 0 }}>
            <AlbumCard cover={ALBUM_COVER_AB} title={r.title} artist={r.artist} year={r.year} picks={r.picks} />
          </div>
        ))}
      </div>
    </div>
  );
}

const shelfArrowStyle = {
  width: 32, height: 32, borderRadius: "50%",
  background: "transparent", border: "1px solid var(--wimb-line)",
  color: "var(--wimb-fg-1)", cursor: "pointer",
  display: "inline-flex", alignItems: "center", justifyContent: "center",
  fontSize: 14, fontFamily: "var(--wimb-font-sans)",
};

/* ============================================================
   Stumble — one random record, vinyl peeks out on hover.
   "Spin again" cycles to another random pick.
   ============================================================ */
/* ============================================================
   FeaturedRecord — combines what used to be "Editor's pick"
   and "Stumble" into a single section.
     · Default state shows the editor's pick (Kind of Blue)
       with a picker quote.
     · "Spin again" switches to random mode — different record
       each click, no quote, slightly different copy.
     · "Today's pick" button returns to the curated state.
   The vinyl-out-of-sleeve hover is preserved.
   ============================================================ */
function FeaturedRecord() {
  const editorIdx = 0; // Kind of Blue is RECORDS_AB[0]
  // Random pick is held separately so the editor's pick is always recoverable.
  const initialRandom = useMemo(() => {
    let n = editorIdx;
    while (n === editorIdx) n = Math.floor(Math.random() * RECORDS_AB.length);
    return n;
  }, []);
  const [mode, setMode] = useState("editor");   // "editor" | "random"
  const [randomIdx, setRandomIdx] = useState(initialRandom);
  const [hov, setHov] = useState(false);

  const r = mode === "editor" ? RECORDS_AB[editorIdx] : RECORDS_AB[randomIdx];

  const spin = () => {
    let n = mode === "random" ? randomIdx : editorIdx;
    const ban = mode === "random" ? randomIdx : editorIdx;
    while (n === ban) n = Math.floor(Math.random() * RECORDS_AB.length);
    setRandomIdx(n);
    setMode("random");
  };

  return (
    <section style={{
      position: "relative",
      background: "var(--wimb-bg-1)",
      borderTop: "1px solid var(--wimb-line)",
      borderBottom: "1px solid var(--wimb-line)",
      padding: "96px var(--wimb-gutter)",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: "-80px",
        backgroundImage: `url(${ALBUM_COVER_AB})`,
        backgroundSize: "cover", backgroundPosition: "center",
        filter: "blur(160px) saturate(0.4)",
        opacity: 0.22, transform: "scale(1.15)",
        zIndex: 0,
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(20,20,20,0.6) 100%)",
        zIndex: 1,
      }} />

      <div style={{ position: "relative", zIndex: 2, display: "flex", gap: 80, alignItems: "center" }}>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
          {/* Eyebrow + mode pip */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>
              {mode === "editor" ? "Editor's pick · today" : "A random spin"}
            </div>
            {mode === "random" && (
              <button onClick={() => setMode("editor")} style={{
                background: "transparent", border: "1px solid var(--wimb-line)",
                color: "var(--wimb-fg-2)", borderRadius: 9999,
                fontFamily: "var(--wimb-font-sans)", fontSize: 11,
                letterSpacing: "-0.010em",
                padding: "2px 10px", cursor: "pointer",
              }}>← today's pick</button>
            )}
          </div>

          <h2 style={{
            margin: 0, fontWeight: 400,
            fontSize: 88, lineHeight: "80px",
            letterSpacing: "-0.025em", color: "var(--wimb-fg-0)",
            textWrap: "balance",
          }}>{r.title}</h2>
          <div style={{
            fontSize: 32, color: "var(--wimb-fg-2)",
            letterSpacing: "-0.020em",
          }}>{r.artist}</div>
          <div style={{
            marginTop: 4,
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
          }}>
            {r.year} · {r.genre} · {r.picks}× picked
            {mode === "editor" && " · the most-picked record of all time"}
          </div>

          {/* Quote — editor's pick only */}
          {mode === "editor" && (
            <>
              <blockquote style={{
                margin: "24px 0 0", maxWidth: 520, padding: 0,
                fontSize: 22, lineHeight: "30px",
                letterSpacing: "-0.010em", color: "var(--wimb-fg-1)",
                textWrap: "pretty",
              }}>
                <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
                If you only own one jazz record, this is the one. I don't think there's a curator on the show who doesn't pull it out eventually.
                <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
              </blockquote>
              <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%",
                  backgroundImage: `url(${CURATOR_SM_AB})`,
                  backgroundSize: "cover", backgroundPosition: "center",
                }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--wimb-fg-0)" }}>Bill Hader</div>
                  <div style={{ fontSize: 12, color: "var(--wimb-fg-3)" }}>Episode #214 · Feb 2019</div>
                </div>
              </div>
            </>
          )}

          {/* Random-mode tagline */}
          {mode === "random" && (
            <p style={{
              margin: "16px 0 0", maxWidth: 460,
              fontSize: 16, lineHeight: "26px",
              letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
            }}>One record from the archive, picked at random. The recommendation engine here is gravity.</p>
          )}

          {/* Actions */}
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <a style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 20px",
              background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)",
              border: "none", borderRadius: 9999,
              fontFamily: "var(--wimb-font-sans)", fontSize: 14, fontWeight: 700,
              letterSpacing: "-0.010em", cursor: "pointer",
            }} href="Album page with player.html">Open the album →</a>
            <button onClick={spin} style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 20px",
              background: "transparent", color: "var(--wimb-fg-0)",
              border: "1px solid var(--wimb-line)", borderRadius: 9999,
              fontFamily: "var(--wimb-font-sans)", fontSize: 14,
              letterSpacing: "-0.010em", cursor: "pointer",
            }}>↻ {mode === "editor" ? "Spin a random one" : "Spin again"}</button>
          </div>
        </div>

        {/* Vinyl + sleeve */}
        <div
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          style={{ position: "relative", width: 420, height: 360, flexShrink: 0, cursor: "pointer" }}
        >
          <div style={{
            position: "absolute", left: 0, top: 0,
            width: 360, height: 360,
            transform: hov ? "translateX(60px) rotate(40deg)" : "translateX(0) rotate(0deg)",
            transition: "transform 600ms cubic-bezier(0.2,0,0.2,1)",
          }}>
            <div style={{
              width: 360, height: 360, borderRadius: "50%",
              background: "radial-gradient(circle, #0D0D0D 18%, #1C1C1C 19%, #1C1C1C 100%)",
              boxShadow: "inset 0 0 0 1px rgba(60,60,60,0.4), 0 30px 60px rgba(0,0,0,0.5)",
              position: "relative",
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
          </div>
          <a href="Album page with player.html" style={{
            position: "absolute", left: 0, top: 0,
            width: 360, height: 360, borderRadius: 3,
            background: `url(${ALBUM_COVER_AB}) center / cover no-repeat`,
            boxShadow: "var(--wimb-shadow-vinyl)",
            display: "block",
          }} />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Stumble — kept as an alias for back-compat. Older call sites
   used <Stumble />; the new combined component is FeaturedRecord.
   ============================================================ */
function Stumble() {
  return <FeaturedRecord />;
}

/* ============================================================
   AllAlbums — full-bleed grid of every record in the archive,
   with the same filter chrome as the Curators page:
     · Decade chips (All / 1950s ... 2020s)
     · A–Z jump strip (per first letter of title)
     · Instant text search (title + artist)
   Replaces the old "themed shelves" + "browse by decade" pair.
   ============================================================ */
function AllAlbums({ goAlbum }) {
  const [q, setQ] = useState("");
  const [decade, setDecade] = useState("All");
  const [genre, setGenre] = useState("All");

  const filtered = useMemo(() => {
    const nq = q.trim().toLowerCase();
    return RECORDS_AB
      .filter((r) => {
        if (decade !== "All") {
          const d = DECADES_AB.find((x) => x.label === decade);
          if (!d || r.year < d.from || r.year > d.to) return false;
        }
        if (genre !== "All" && r.genre !== genre) return false;
        if (nq && !(`${r.title} ${r.artist} ${r.genre}`.toLowerCase().includes(nq))) return false;
        return true;
      })
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [q, decade, genre]);

  const decades = [
    { label: "All",  count: RECORDS_AB.length },
    ...DECADES_AB.map((d) => ({
      label: d.label,
      count: countByDecade(d),
    })).filter((d) => d.count > 0),
  ];

  // Letters present in the filtered list
  const presentLetters = useMemo(() => {
    const s = new Set();
    filtered.forEach((r) => {
      const m = r.title.match(/[A-Za-z]/);
      s.add(m ? m[0].toUpperCase() : "#");
    });
    return s;
  }, [filtered]);

  const jump = (L) => {
    const el = document.getElementById(`album-letter-${L}`);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 200;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Tag the first record per starting letter so the jump can scroll to it.
  const firstByLetter = useMemo(() => {
    const seen = new Set(), m = new Map();
    filtered.forEach((r) => {
      const ch = r.title.match(/[A-Za-z]/);
      const L = ch ? ch[0].toUpperCase() : "#";
      if (!seen.has(L)) { seen.add(L); m.set(r.title + r.artist, L); }
    });
    return m;
  }, [filtered]);

  return (
    <section style={{
      background: "var(--wimb-bg-1)",
      borderTop: "1px solid var(--wimb-line)",
      borderBottom: "1px solid var(--wimb-line)",
    }}>
      {/* Section heading */}
      <div style={{ padding: "80px var(--wimb-gutter) 32px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <Eyebrow>All albums</Eyebrow>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>
            {filtered.length} of {RECORDS_AB.length} records
            {decade !== "All" ? ` · ${decade}` : ""}
            {genre !== "All" ? ` · ${genre}` : ""}
            {q ? ` · matching "${q}"` : ""}
          </div>
        </div>
      </div>

      {/* Sticky filter bar — decade chips + search */}
      <div style={{
        position: "sticky", top: 64, zIndex: 8,
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "16px var(--wimb-gutter)",
        display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
      }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {decades.map((d) => {
            const active = decade === d.label;
            return (
              <button key={d.label} onClick={() => setDecade(d.label)} style={{
                height: 32, padding: "0 14px", borderRadius: 9999,
                background: active ? "var(--wimb-fg-0)" : "transparent",
                color: active ? "var(--wimb-bg-0)" : "var(--wimb-fg-1)",
                border: active ? "none" : "1px solid var(--wimb-line)",
                cursor: "pointer",
                fontFamily: "var(--wimb-font-sans)", fontSize: 12,
                letterSpacing: "-0.010em", fontWeight: 700,
                display: "inline-flex", alignItems: "center", gap: 6,
              }}>
                {d.label === "All" ? "All decades" : d.label}
                <span style={{
                  fontSize: 10, fontFamily: "var(--wimb-font-mono)",
                  color: active ? "var(--wimb-bg-0)" : "var(--wimb-fg-3)",
                  opacity: 0.7,
                }}>{d.count}</span>
              </button>
            );
          })}
        </div>

        <div style={{ flex: 1 }} />

        {/* Genre dropdown — second filter dimension. */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          height: 32, padding: "0 14px",
          background: "transparent",
          border: "1px solid var(--wimb-line)", borderRadius: 9999,
          color: "var(--wimb-fg-1)",
          position: "relative",
        }}>
          <span style={{
            fontSize: 11, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
          }}>Genre</span>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            style={{
              background: "transparent", border: 0, outline: 0,
              color: "var(--wimb-fg-0)",
              fontFamily: "var(--wimb-font-sans)",
              fontSize: 12, fontWeight: 700, letterSpacing: "-0.010em",
              appearance: "none", WebkitAppearance: "none",
              paddingRight: 12,
              cursor: "pointer",
            }}
          >
            <option value="All">All genres</option>
            {GENRES_AB.map((g) => (
              <option key={g.name} value={g.name}>{g.name} ({g.count})</option>
            ))}
          </select>
          <span style={{
            position: "absolute", right: 10, top: "50%",
            transform: "translateY(-50%)",
            fontSize: 9, color: "var(--wimb-fg-3)", pointerEvents: "none",
          }}>▾</span>
        </div>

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
            placeholder="Search title or artist…"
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
        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((L) => {
          const has = presentLetters.has(L);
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
              }}
              onMouseEnter={(e) => { if (has) e.currentTarget.style.color = "var(--wimb-fg-4)"; }}
              onMouseLeave={(e) => { if (has) e.currentTarget.style.color = "var(--wimb-fg-0)"; }}
            >{L}</button>
          );
        })}
      </div>

      {/* The grid */}
      <div style={{ padding: "32px var(--wimb-gutter) 96px" }}>
        {filtered.length === 0 ? (
          <div style={{
            padding: "64px 0",
            fontSize: 22, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
          }}>
            No records match {q ? `"${q}"` : ""}{decade !== "All" ? ` in ${decade}` : ""}{genre !== "All" ? ` (${genre})` : ""}.
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            columnGap: 24, rowGap: 48,
          }}>
            {filtered.map((r) => {
              const anchor = firstByLetter.get(r.title + r.artist);
              return (
                <a key={r.title + r.artist} href="#"
                   id={anchor ? `album-letter-${anchor}` : undefined}
                   onClick={(e) => { e.preventDefault(); goAlbum && goAlbum(); }}
                   style={{
                     display: "flex", flexDirection: "column", gap: 10,
                     textDecoration: "none", color: "inherit",
                     scrollMarginTop: 200,
                   }}>
                  <div style={{
                    position: "relative",
                    width: "100%", aspectRatio: "1 / 1",
                    background: `url(${ALBUM_COVER_AB}) center / cover no-repeat`,
                    borderRadius: 3,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
                  }}>
                    {/* picks chip */}
                    <div style={{
                      position: "absolute", right: 8, top: 8,
                      padding: "3px 8px",
                      background: "rgba(13,13,13,0.85)",
                      color: "var(--wimb-fg-0)",
                      borderRadius: 3,
                      fontSize: 11, letterSpacing: "-0.010em",
                      fontVariantNumeric: "tabular-nums",
                    }}>{r.picks}×</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <div style={{
                      fontWeight: 700, fontSize: 14, lineHeight: "18px",
                      color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                    }}>{r.title}</div>
                    <div style={{
                      fontSize: 12, color: "var(--wimb-fg-2)",
                      letterSpacing: "-0.010em",
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                    }}>{r.artist}</div>
                    <div style={{
                      marginTop: 2,
                      fontSize: 11, color: "var(--wimb-fg-3)",
                      letterSpacing: "-0.010em",
                      fontVariantNumeric: "tabular-nums",
                    }}>{r.year} · {r.genre}</div>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================
   The page
   ============================================================ */
function AlbumsBrowse() {
  const goAlbum = () => { window.location.href = "Album page with player.html"; };

  // Editor's pick — pick #1 in the canon for now
  const editorsPick = RECORDS_AB[0]; // Kind of Blue

  // Themed shelves
  const recently = RECORDS_AB.slice(22, 33); // newer
  const canon    = [...RECORDS_AB].sort((a, b) => b.picks - a.picks).slice(0, 8);
  const deepCuts = RECORDS_AB.filter((r) => r.picks <= 2);

  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="Albums" onNav={() => {}} />

      {/* ================== HERO ================== */}
      <div style={{ position: "relative", padding: "96px var(--wimb-gutter) 64px", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${ALBUM_COVER_AB})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(180px) saturate(0.4)",
          opacity: 0.22, transform: "scale(1.15)",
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
          }}>The archive · all records</div>

          <h1 style={{
            margin: 0, fontWeight: 400,
            fontSize: 120, lineHeight: "108px",
            letterSpacing: "-0.025em", color: "var(--wimb-fg-0)",
          }}>3,500 records.</h1>

          <p style={{
            margin: "32px 0 0", maxWidth: 720,
            fontSize: 22, lineHeight: "30px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>Logged across 989 episodes of Amoeba's What's In My Bag. Browse by genre, by decade, by canon, or just stumble.</p>

          {/* Stat strip */}
          <div style={{
            marginTop: 56,
            display: "grid", gridTemplateColumns: "repeat(4, max-content)", gap: 64,
            borderTop: "1px solid var(--wimb-line)", paddingTop: 24,
          }}>
            {[
              { k: "Records",     v: "3,500" },
              { k: "Curators",    v: "575" },
              { k: "Episodes",    v: "989" },
              { k: "Genres",      v: GENRES_AB.length + "+" },
            ].map((s) => (
              <div key={s.k} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>{s.k}</div>
                <div style={{ fontWeight: 700, fontSize: 32, color: "var(--wimb-fg-0)", letterSpacing: "-0.015em" }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================== ALL ALBUMS — grid + filters ================== */}
      <AllAlbums goAlbum={goAlbum} />

      {/* ================== BROWSE BY GENRE — dedicated genre pages ================== */}
      <section style={{ padding: "96px var(--wimb-gutter)" }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: 24,
          marginBottom: 48,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 24,
        }}>
          <div>
            <Eyebrow>Or go deeper · by genre</Eyebrow>
            <div style={{ marginTop: 8, fontSize: 16, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em", maxWidth: 520 }}>
              Each genre has its own room. Click a crate to see every record in it, the curators who picked them, and the threads between.
            </div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>
            {GENRES_AB.length} genres
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 32,
        }}>
          {GENRES_AB.map((g) => (
            <GenreCrate key={g.name} g={g} onGo={(name) => {
              if (name === "Hip-hop") window.location.href = "Genre - Hip-hop page.html";
            }} />
          ))}
        </div>
      </section>

      {/* ================== STUMBLE ================== */}
      <Stumble />

      {/* ================== CONTINUE IN THE ARCHIVE ================== */}
      <section style={{
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 16, textAlign: "center",
        }}>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>Continue in the archive</div>
          <h2 style={{
            margin: 0, fontWeight: 400,
            fontSize: 56, lineHeight: "60px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
          }}>The wall is long.</h2>
          <p style={{
            margin: "8px 0 0", maxWidth: 460,
            fontSize: 16, lineHeight: "24px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>This page only shows {RECORDS_AB.length} of 3,500. Walk the canon, find a picker, or come back tomorrow when the editor's pick rotates.</p>

          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <a style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 24px",
              background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)",
              border: "none", borderRadius: 9999, cursor: "pointer",
              fontFamily: "var(--wimb-font-sans)", fontSize: 14, fontWeight: 700,
              letterSpacing: "-0.010em",
            }} href="Canon page redesigns.html">See the canon →</a>
            <a style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 20px",
              background: "transparent", color: "var(--wimb-fg-0)",
              border: "1px solid var(--wimb-line)", borderRadius: 9999,
              fontFamily: "var(--wimb-font-sans)", fontSize: 14,
              letterSpacing: "-0.010em", cursor: "pointer",
            }} href="#">Browse 575 curators →</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

Object.assign(window, { AlbumsBrowse });
