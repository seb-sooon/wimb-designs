/* eslint-disable */
/* ============================================================
   HomeWithPlayer
   ------------------------------------------------------------
   Homepage redesigned with the album-page DNA:

     · Atmospheric blurred-cover backdrop bleeding into bg-0
       behind the text hero
     · bg-0 → bg-1 → bg-0 → bg-1 panel rhythm
     · Featured-episode hero in the middle, full-bleed, with
       the vinyl-out-of-sleeve treatment applied to the
       episode (sleeve = YouTube thumb, vinyl peeks out on
       hover and spins; click = open Youtube)
     · Records they picked collapsed to 6 by default with
       a refined \u201cShow 4 more\u201d toggle.

   Copy lightly revised — the existing voice is preserved.
   No audio playback on the homepage (per spec) — the now-
   playing bar lives only on /album/*.
   ============================================================ */

const ALBUM_COVER_H = "assets/images/album-abbey-road.png";
const CURATOR_LG_H = "assets/images/curator-portrait-large.png";
const CURATOR_SM_H = "assets/images/curator-portrait.png";
const YT_THUMB_H = "assets/images/youtube-thumbnail.jpg";

const BAG_H = [
{ title: "The Low End Theory", artist: "A Tribe Called Quest", year: 1991, picks: 4 },
{ title: "Amnesiac", artist: "Radiohead", year: 2001, picks: 3 },
{ title: "Bitches Brew", artist: "Miles Davis", year: 1970, picks: 5 },
{ title: "Ziggy Stardust", artist: "David Bowie", year: 1972, picks: 4 },
{ title: "Journey in Satchidananda", artist: "Alice Coltrane", year: 1971, picks: 3 },
{ title: "Hounds of Love", artist: "Kate Bush", year: 1985, picks: 6 },
{ title: "Tender Buttons", artist: "Broadcast", year: 2005, picks: 2 },
{ title: "King Tubbys Meets Rockers Uptown", artist: "Augustus Pablo", year: 1976, picks: 3 },
{ title: "Selected Ambient Works 85-92", artist: "Aphex Twin", year: 1992, picks: 5 },
{ title: "Abbey Road", artist: "The Beatles", year: 1969, picks: 4 }];


/* ============================================================
   Featured-episode hero — restructured to mirror the album-page
   picker card. Widescreen 16:9 YouTube thumbnail with a clear
   outbound link (we can't embed video), and a column for the
   picker's portrait, role, bio, and bag preview below.
   ============================================================ */
function FeaturedEpisode({ go }) {
  const [hover, setHover] = useState(false);

  return (
    <section style={{
      background: "var(--wimb-bg-1)",
      borderTop: "1px solid var(--wimb-line)",
      borderBottom: "1px solid var(--wimb-line)",
      padding: "96px var(--wimb-gutter)"
    }}>
      <div>
        {/* Section heading */}
        <div style={{
          display: "flex", alignItems: "baseline", gap: 16,
          paddingBottom: 24, marginBottom: 48,
          borderBottom: "1px solid var(--wimb-line)",
        }}>
          <Eyebrow>Today's picker</Eyebrow>
          <div style={{ flex: 1 }} />
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
          }}>Episode #214 · February 2019 · 2.1M views</div>
        </div>

        {/* Two-column layout: widescreen YT thumb + picker info */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)",
          gap: 56, alignItems: "start"
        }}>
          {/* ---- LEFT: widescreen 16:9 YouTube thumbnail ---- */}
          <a
            href="https://www.youtube.com/watch?v=example"
            target="_blank" rel="noopener noreferrer"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              display: "block", position: "relative",
              aspectRatio: "16 / 9", width: "100%",
              borderRadius: 6, overflow: "hidden",
              background: `url(${YT_THUMB_H}) center / cover no-repeat`,
              boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
              border: "1px solid var(--wimb-line)",
              cursor: "pointer"
            }}>
            
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(13,13,13,0.55) 100%)"
            }} />
            {/* Play affordance */}
            <div style={{
              position: "absolute", inset: 0,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <div style={{
                width: 88, height: 88, borderRadius: "50%",
                background: "rgba(13,13,13,0.6)",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "transform 180ms cubic-bezier(0.2,0,0.2,1)",
                transform: hover ? "scale(1.06)" : "scale(1)"
              }}>
                <div style={{
                  width: 0, height: 0,
                  borderLeft: "26px solid var(--wimb-fg-0)",
                  borderTop: "16px solid transparent",
                  borderBottom: "16px solid transparent",
                  marginLeft: 8
                }} />
              </div>
            </div>
            {/* Runtime chip */}
            <div style={{
              position: "absolute", left: 16, bottom: 16,
              background: "rgba(13,13,13,0.85)",
              padding: "4px 10px", borderRadius: 3,
              fontSize: 11, color: "var(--wimb-fg-0)",
              fontVariantNumeric: "tabular-nums", letterSpacing: "-0.010em"
            }}>14:38</div>
            {/* Watch-on-YT chip */}
            <div style={{
              position: "absolute", right: 16, top: 16,
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "rgba(13,13,13,0.85)",
              padding: "6px 10px", borderRadius: 3,
              fontSize: 11, color: "var(--wimb-fg-0)", letterSpacing: "-0.010em"
            }}>Watch on Youtube ↗</div>
          </a>

          {/* ---- RIGHT: picker info column ---- */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{
                width: 64, height: 64, borderRadius: "50%",
                backgroundImage: `url(${CURATOR_SM_H})`,
                backgroundSize: "cover", backgroundPosition: "center",
                flexShrink: 0,
                border: "1px solid var(--wimb-line)"
              }} />
              <div style={{ minWidth: 0 }}>
                <div style={{
                  fontSize: 12, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                  marginBottom: 4
                }}>The picker</div>
                <h2 style={{
                  margin: 0, fontWeight: 400,
                  fontSize: 48, lineHeight: "52px",
                  letterSpacing: "-0.022em", color: "var(--wimb-fg-0)"
                }}>Bill Hader</h2>
              </div>
            </div>

            <div style={{
              fontSize: 14, color: "var(--wimb-fg-2)",
              letterSpacing: "-0.010em",
              paddingBottom: 16,
              borderBottom: "1px solid var(--wimb-line)"
            }}>Actor, comedian & writer — Saturday Night Live, Barry</div>

            <p style={{
              margin: 0,
              fontSize: 16, lineHeight: "26px",
              letterSpacing: "-0.010em", color: "var(--wimb-fg-1)",
              textWrap: "pretty"
            }}>
              William Thomas Hader Jr. is an American actor, comedian, screenwriter, and producer. He was a cast member on Saturday Night Live from 2005 to 2013, for which he received four Primetime Emmy Award nominations and a Peabody Award. He became known for his impressions and especially for his work on the Weekend Update segments, where he played Stefon, a flamboyant New York City nightclub tour guide.
            </p>

            {/* Meta row */}
            <dl style={{
              margin: "8px 0 0",
              display: "grid", gridTemplateColumns: "auto 1fr",
              columnGap: 24, rowGap: 8,
              fontSize: 13, letterSpacing: "-0.010em"
            }}>
              <dt style={{ color: "var(--wimb-fg-3)" }}>In their bag</dt>
              <dd style={{ margin: 0, color: "var(--wimb-fg-1)" }}>14 records · 4 decades</dd>
              <dt style={{ color: "var(--wimb-fg-3)" }}>Runtime</dt>
              <dd style={{ margin: 0, color: "var(--wimb-fg-1)" }}>14:38</dd>
              <dt style={{ color: "var(--wimb-fg-3)" }}>Views</dt>
              <dd style={{ margin: 0, color: "var(--wimb-fg-1)" }}>2.1M on Youtube</dd>
            </dl>

            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <a
                href="https://www.youtube.com/watch?v=example"
                target="_blank" rel="noopener noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  height: 44, padding: "0 24px",
                  background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)",
                  border: "none", borderRadius: 9999,
                  fontFamily: "var(--wimb-font-sans)", fontSize: 14, fontWeight: 700,
                  letterSpacing: "-0.010em"
                }}>
                Watch on Youtube ↗</a>
              <a
                href="#"
                onClick={(e) => {e.preventDefault();go && go("curator");}}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  height: 44, padding: "0 20px",
                  background: "transparent", color: "var(--wimb-fg-0)",
                  border: "1px solid var(--wimb-line)", borderRadius: 9999,
                  fontFamily: "var(--wimb-font-sans)", fontSize: 14,
                  letterSpacing: "-0.010em", cursor: "pointer"
                }}>
                Browse the bag →</a>
            </div>
          </div>
        </div>

        {/* Their bag — 4 cards as a teaser */}
        <div style={{ marginTop: 80 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 24 }}>
            <Eyebrow>From their bag</Eyebrow>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>4 of 14 picks</div>
            <div style={{ flex: 1 }} />
            <a
              href="#"
              onClick={(e) => {e.preventDefault();go && go("curator");}}
              style={{ fontSize: 14, color: "var(--wimb-fg-1)", letterSpacing: "-0.010em", cursor: "pointer" }}>
              See all 14 →</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
            {BAG_H.slice(0, 4).map((a) =>
            <AlbumCard key={a.title} cover={ALBUM_COVER_H} {...a} onClick={() => go && go("album")} />
            )}
          </div>
        </div>
      </div>
    </section>);

}

/* ============================================================
   DriftingRecords — subtle background ornament for the hero.
   A handful of concentric-ring "records" in tinted red/blue
   drift slowly across the hero, well behind everything.
   Rendered as thin SVG strokes at very low opacity; respects
   prefers-reduced-motion via the keyframes guard below.
   ============================================================ */
/* ============================================================
   Atmosphere palettes — used by DriftingRecords + by the
   page-level CSS variable for the clay accent.
   ============================================================ */
const ATMO_PALETTES = {
  clay:  { a: "#7A6E62", b: "#A89A8A", c: "#3E342A", accent: "#7A6E62" },
  ember: { a: "#A53C3C", b: "#7A2F2F", c: "#C25A3A", accent: "#A53C3C" },
  cool:  { a: "#3E5E94", b: "#2A4878", c: "#6A8AB8", accent: "#3E5E94" },
  mono:  { a: "#5A5550", b: "#3E3A35", c: "#7A6E62", accent: "#7A6E62" },
};

/* DriftingRecords — accepts `intensity` and `palette`.
   intensity ∈ "off" | "quiet" | "subtle" | "loud"  */
function DriftingRecords({ intensity = "subtle", palette = "clay" }) {
  if (intensity === "off") return null;

  const P = ATMO_PALETTES[palette] || ATMO_PALETTES.clay;

  // Vertical positions, sizes, durations, delays, directions are stable;
  // intensity selects how many records show and how present they are.
  const ALL = [
    { top: 8,  size: 520, tint: P.b, ring: P.a, dur: 90,  delay:   0, dir:  1 },
    { top: 28, size: 360, tint: P.a, ring: P.b, dur: 70,  delay: -22, dir: -1 },
    { top: 58, size: 620, tint: P.c, ring: P.a, dur: 110, delay: -40, dir:  1 },
    { top: 78, size: 300, tint: P.b, ring: P.a, dur: 60,  delay: -10, dir: -1 },
    { top: 44, size: 440, tint: P.a, ring: P.c, dur: 95,  delay: -58, dir:  1 },
    // extras for "loud"
    { top: 18, size: 240, tint: P.c, ring: P.b, dur: 55,  delay: -33, dir: -1 },
    { top: 68, size: 280, tint: P.a, ring: P.c, dur: 65,  delay: -47, dir:  1 },
    { top: 36, size: 200, tint: P.b, ring: P.a, dur: 50,  delay: -8,  dir: -1 },
    { top: 88, size: 380, tint: P.c, ring: P.b, dur: 100, delay: -70, dir:  1 },
  ];
  const count = intensity === "loud" ? ALL.length
              : intensity === "quiet" ? 3 : 5;
  const opacity = intensity === "loud" ? 0.65
               : intensity === "quiet" ? 0.32 : 0.45;
  const records = ALL.slice(0, count);

  return (
    <div aria-hidden="true" style={{
      position: "absolute", inset: 0,
      pointerEvents: "none", overflow: "hidden",
      zIndex: 0
    }}>
      {records.map((r, i) =>
      <div key={i} style={{
        position: "absolute",
        top: `${r.top}%`, left: 0,
        width: r.size, height: r.size,
        marginTop: -r.size / 2,
        opacity,
        animation: `wimb-drift-${r.dir > 0 ? "r" : "l"} ${r.dur}s linear ${r.delay}s infinite`,
        willChange: "transform"
      }}>
          <svg width={r.size} height={r.size} viewBox="0 0 100 100" style={{ display: "block" }}>
            <circle cx="50" cy="50" r="49" fill="none" stroke={r.tint} strokeWidth="0.9" />
            {[44, 38, 32, 26, 20, 14].map((rad, j) =>
          <circle key={j} cx="50" cy="50" r={rad}
          fill="none" stroke={r.ring}
          strokeWidth="0.5" strokeOpacity={0.85 - j * 0.08} />
          )}
            <circle cx="50" cy="50" r="8" fill="none" stroke={r.tint} strokeWidth="0.7" />
            <circle cx="50" cy="50" r="1.2" fill={r.tint} />
          </svg>
        </div>
      )}
    </div>);

}

/* ============================================================
   AboutAmoeba — bottom-of-page panel.
   Short blurb on what Amoeba is, a 3-store gallery
   (Hollywood / Berkeley / San Francisco), short history,
   and outbound links to amoeba.com, the WIMB grid, and the
   Youtube channel.  Imagery uses striped placeholders — the
   user can drop in real photography later.
   ============================================================ */
function AboutAmoeba() {
  const stores = [
  {
    name: "Hollywood",
    addr: "6200 Hollywood Blvd, Los Angeles",
    opened: 2001,
    note: "The largest of the three. Where most What's In My Bag? episodes were filmed.",
    photo: "assets/images/amoeba-hollywood.jpg"
  },
  {
    name: "Berkeley",
    addr: "2455 Telegraph Ave, Berkeley",
    opened: 1990,
    note: "The original. A converted bowling alley two blocks from campus.",
    photo: "https://www.fiftygrande.com/wp-content/uploads/2021/02/5e38c6ce5db83402573c2cfc_01_amoebaMusic.jpg"
  },
  {
    name: "San Francisco",
    addr: "1855 Haight St, San Francisco",
    opened: 1997,
    note: "Built inside an old bowling alley on Haight Street, west of Ashbury.",
    photo: "assets/images/amoeba-sanfrancisco.jpg"
  }];


  const outboundLinks = [
  { label: "amoeba.com", sub: "The store", href: "https://www.amoeba.com" },
  { label: "What's In My Bag?", sub: "The full episode grid", href: "https://www.amoeba.com/whats-in-my-bag/#/grid/1" },
  { label: "Youtube channel", sub: "989 episodes, archived", href: "https://www.youtube.com/channel/UC9DkCKm4_VDztRRyge4mCJQ" }];


  return (
    <section style={{
      background: "var(--wimb-bg-1)",
      borderTop: "1px solid var(--wimb-line)",
      borderBottom: "1px solid var(--wimb-line)",
      padding: "96px var(--wimb-gutter)"
    }}>
      {/* Intro block */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.2fr)",
        gap: 64, alignItems: "start",
        marginBottom: 64
      }}>
        <div>
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
            marginBottom: 16
          }}>About the store</div>
          <h2 style={{
            margin: 0, fontWeight: 400,
            fontSize: 40, lineHeight: "44px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
            maxWidth: 460,
            textWrap: "balance"
          }}>The world's largest independent record store.</h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 620 }}>
          <p style={{
            margin: 0,
            fontSize: 16, lineHeight: "26px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
            textWrap: "pretty"
          }}>
            Amoeba Music opened in 1990 in a converted bowling alley on Telegraph Avenue in Berkeley. Three former Rasputin Music employees — Marc Weinstein, Mike Boyder and Dave Prinz — wanted a store that took every format seriously: new, used, vinyl, CD, cassette, the bargain bin and the rare-records glass case, all in one room.
          </p>
          <p style={{
            margin: 0,
            fontSize: 16, lineHeight: "26px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
            textWrap: "pretty"
          }}>
            A second location opened on Haight Street in San Francisco in 1997 and a flagship on Hollywood Boulevard followed in 2001 — together they remain the largest independent record retailer in the world. The <em>What's In My Bag?</em> series began at the Hollywood store in 2007 and has been running ever since.
          </p>
        </div>
      </div>

      {/* Store gallery */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 24,
        marginBottom: 56
      }}>
        {stores.map((s, i) =>
        <div key={s.name} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{
            position: "relative",
            aspectRatio: "16 / 9", width: "100%",
            borderRadius: 6, overflow: "hidden",
            border: "1px solid var(--wimb-line)",
            background: "var(--wimb-bg-2)"
          }}>
              <img
              src={s.photo}
              alt={`Amoeba Music ${s.name} storefront`}
              loading="lazy"
              style={{
                display: "block",
                width: "100%", height: "100%",
                objectFit: "cover",
                filter: "saturate(0.85) brightness(0.92)"
              }} />
            
              <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)",
              pointerEvents: "none"
            }} />
              <div style={{
              position: "absolute", left: 12, bottom: 10,
              fontFamily: "var(--wimb-font-mono)",
              fontSize: 10, color: "var(--wimb-fg-1)",
              letterSpacing: "-0.010em"
            }}>Amoeba · {s.name}</div>
            </div>
            <div style={{
            display: "flex", alignItems: "baseline", gap: 12,
            paddingTop: 8,
            borderTop: "1px solid var(--wimb-line)"
          }}>
              <div style={{
              fontSize: 18, color: "var(--wimb-fg-0)",
              letterSpacing: "-0.010em"
            }}>{s.name}</div>
              <div style={{ flex: 1 }} />
              <div style={{
              fontSize: 11, color: "var(--wimb-fg-3)",
              letterSpacing: "-0.010em",
              fontVariantNumeric: "tabular-nums"
            }}>Opened {s.opened}</div>
            </div>
            <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em"
          }}>{s.addr}</div>
            <p style={{
            margin: 0,
            fontSize: 14, lineHeight: "22px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
            textWrap: "pretty"
          }}>{s.note}</p>
          </div>
        )}
      </div>

      {/* Outbound links — sit on hairlines, monospace-flavored */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        borderTop: "1px solid var(--wimb-line)"
      }}>
        {outboundLinks.map((l, i) =>
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
        style={{
          display: "flex", alignItems: "center",
          padding: "24px 0",
          gap: 16,
          borderRight: i < outboundLinks.length - 1 ? "1px solid var(--wimb-line)" : "none",
          paddingLeft: i === 0 ? 0 : 24,
          paddingRight: i === outboundLinks.length - 1 ? 0 : 24,
          textDecoration: "none"
        }}>
          
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
              fontSize: 11, color: "var(--wimb-fg-3)",
              letterSpacing: "-0.010em",
              marginBottom: 4
            }}>{l.sub}</div>
              <div style={{
              fontSize: 18, color: "var(--wimb-fg-0)",
              letterSpacing: "-0.010em"
            }}>{l.label}</div>
            </div>
            <span style={{
            fontSize: 18, color: "var(--wimb-fg-2)",
            transform: "translateY(-1px)"
          }}>↗</span>
          </a>
        )}
      </div>
    </section>);

}
/* ============================================================
   ThreeDoorways — the spine of the homepage.

   Three full-bleed alternating sections. Each takes the full
   width, with a large visual preview on one side and the
   doorway's copy on the other. Sides alternate for rhythm and
   the background flips bg-0 / bg-1 between them.

     · Pickers   — large avatar wall
     · Records   — large fanned vinyl pile
     · The canon — full top-10 ledger
   ============================================================ */

/* Monogram avatar (used where we don't have a real portrait).
   Initials inside a clay/cream/dark disc, varies with seed.   */
function Monogram({ name, size = 56, seed = 0 }) {
  const initials = name.
  split(/[\s.]+/).
  filter(Boolean).
  slice(0, 2).
  map((w) => w[0]).
  join("").
  toUpperCase();
  const palettes = [
  { bg: "#7A6E62", fg: "#0D0D0D" },
  { bg: "#F0ECE4", fg: "#2C2520" },
  { bg: "#3E342A", fg: "#F0ECE4" },
  { bg: "#A89A8A", fg: "#0D0D0D" },
  { bg: "#1C1C1C", fg: "#7A6E62" },
  { bg: "#DAD6CE", fg: "#3E342A" }];

  const p = palettes[(seed + initials.charCodeAt(0)) % palettes.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: p.bg, color: p.fg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "var(--wimb-font-sans)",
      fontSize: size * 0.34, fontWeight: 700,
      letterSpacing: "-0.010em",
      border: "1px solid rgba(0,0,0,0.4)",
      flexShrink: 0
    }}>{initials}</div>);

}

/* Inline synthetic sleeve — slimmed copy of AlbumsBrowse's. */
function HomeSleeve({ palette, variant = 0 }) {
  return (
    <div style={{
      width: "100%", height: "100%",
      background: palette.bg, borderRadius: 2,
      position: "relative", overflow: "hidden"
    }}>
      {variant === 0 &&
      <div style={{
        position: "absolute", left: "20%", top: "20%",
        width: "60%", height: "60%", borderRadius: "50%",
        background: palette.label
      }}>
          <div style={{
          position: "absolute", inset: "42%", borderRadius: "50%",
          background: palette.bg
        }} />
        </div>
      }
      {variant === 1 &&
      <div style={{
        position: "absolute", left: 0, right: 0, top: "44%", height: "12%",
        background: palette.label, opacity: 0.9
      }} />
      }
      {variant === 2 &&
      <div style={{
        position: "absolute", left: "15%", top: "55%",
        width: "55%", height: "55%", borderRadius: "50%",
        background: palette.label
      }} />
      }
    </div>);

}

const DOORWAY_SLEEVES = [
{ bg: "#7A6E62", label: "#0D0D0D" },
{ bg: "#1C1C1C", label: "#F0ECE4" },
{ bg: "#3E342A", label: "#DAD6CE" },
{ bg: "#A89A8A", label: "#0D0D0D" },
{ bg: "#DAD6CE", label: "#3E342A" }];


/* ------------------------------------------------------------
   Doorway row — single full-bleed section with copy + preview.
------------------------------------------------------------ */
function DoorwayRow({
  flip = false,
  bg = "bg-0",
  index, eyebrow, title, blurb, ctaText, ctaHref, onCta,
  preview
}) {
  return (
    <section style={{
      background: bg === "bg-1" ? "var(--wimb-bg-1)" : "var(--wimb-bg-0)",
      borderTop: "1px solid var(--wimb-line)",
      padding: "120px var(--wimb-gutter)",
      position: "relative"
    }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)",
        gap: 80,
        alignItems: "center",
        direction: flip ? "rtl" : "ltr"
      }}>
        {/* Text column */}
        <div style={{ direction: "ltr", display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em"
          }}>{eyebrow}</div>
          <h2 style={{
            margin: 0, fontWeight: 400,
            fontSize: 56, lineHeight: "60px",
            letterSpacing: "-0.022em", color: "var(--wimb-fg-0)",
            textWrap: "balance"
          }}>{title}</h2>
          <p style={{
            margin: 0, maxWidth: 480,
            fontSize: 16, lineHeight: "26px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
            textWrap: "pretty"
          }}>{blurb}</p>
          <div style={{ marginTop: 8 }}>
            <a
              href={ctaHref}
              onClick={onCta}
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                height: 48, padding: "0 24px",
                background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)",
                border: "none", borderRadius: 9999, cursor: "pointer",
                fontFamily: "var(--wimb-font-sans)", fontSize: 16, fontWeight: 700,
                letterSpacing: "-0.010em",
                textDecoration: "none"
              }}>
              {ctaText} <span style={{ marginLeft: 2 }}>→</span></a>
          </div>
        </div>

        {/* Preview column */}
        <div style={{ direction: "ltr", minWidth: 0 }}>
          {preview}
        </div>
      </div>
    </section>);

}

/* ------------------------------------------------------------
   Pickers preview — generous avatar wall.
------------------------------------------------------------ */
function PickersPreview() {
  const picks = [
  { name: "Bill Hader", role: "Actor", picks: 14, photo: CURATOR_SM_H },
  { name: "Iggy Pop", role: "Musician", picks: 7 },
  { name: "Fiona Apple", role: "Musician", picks: 8 },
  { name: "Chuck D", role: "Musician", picks: 8 },
  { name: "Brittany Howard", role: "Musician", picks: 7 },
  { name: "DJ Premier", role: "DJ", picks: 9 },
  { name: "Aphex Twin", role: "Musician", picks: 5 },
  { name: "Caroline Polachek", role: "Musician", picks: 6 },
  { name: "Andrew W.K.", role: "Musician", picks: 11 }];

  // 4-column grid; first cell is the hero portrait spanning 2×2.
  // 9 picks fill exactly 4 cols × 3 rows (hero = 4 cells, 8 small = 8 cells).
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
      gridAutoRows: "1fr",
      columnGap: 16, rowGap: 24,
      width: "100%"
    }}>
      {picks.map((p, i) => {
        const isHero = i === 0;
        return (
          <div key={p.name} style={{
            display: "flex", flexDirection: "column", gap: 8,
            gridColumn: isHero ? "span 2" : "span 1",
            gridRow: isHero ? "span 2" : "span 1"
          }}>
            <div style={{
              width: "100%", aspectRatio: "1/1",
              borderRadius: "50%",
              overflow: "hidden",
              position: "relative",
              boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
              border: "1px solid var(--wimb-line)",
              background: "var(--wimb-bg-2)"
            }}>
              {p.photo ?
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: `url(${p.photo})`,
                backgroundSize: "cover", backgroundPosition: "center"
              }} /> :

              <div style={{
                position: "absolute", inset: 0,
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                  <Monogram name={p.name} size={isHero ? 220 : 100} seed={i} />
                </div>
              }
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2, paddingLeft: 4 }}>
              <div style={{
                fontSize: 13,
                color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
              }}>{p.name}</div>
              <div style={{
                fontSize: 11, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
              }}>{p.role} · {p.picks} picks</div>
            </div>
          </div>);

      })}
    </div>);

}

/* ------------------------------------------------------------
   Records preview — fanned pile of 7 sleeves.
------------------------------------------------------------ */
function RecordsPreview() {
  // Symmetric fan; the real Abbey Road sleeve leads at front.
  const layers = [
  { palIdx: 1, variant: 1, rot: -22, tx: -180 },
  { palIdx: 2, variant: 0, rot: -15, tx: -120 },
  { palIdx: 3, variant: 2, rot: -8, tx: -60 },
  { palIdx: 0, variant: 0, rot: 0, tx: 0 },
  { palIdx: 4, variant: 1, rot: 8, tx: 60 },
  { palIdx: 2, variant: 2, rot: 15, tx: 120 },
  { palIdx: 3, variant: 0, rot: 22, tx: 180, isReal: true }];

  return (
    <div style={{
      position: "relative",
      width: "100%", height: 360,
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{ position: "relative", width: 240, height: 240 }}>
        {layers.map((L, i) =>
        <div key={i} style={{
          position: "absolute", inset: 0,
          width: 240, height: 240,
          transform: `translateX(${L.tx}px) rotate(${L.rot}deg)`,
          boxShadow: "0 16px 40px rgba(0,0,0,0.55)",
          borderRadius: 3,
          zIndex: i
        }}>
            {L.isReal ?
          <div style={{
            width: "100%", height: "100%", borderRadius: 3,
            background: `url(${ALBUM_COVER_H}) center / cover no-repeat`
          }} /> :

          <HomeSleeve palette={DOORWAY_SLEEVES[L.palIdx]} variant={L.variant} />
          }
          </div>
        )}
      </div>
    </div>);

}

/* ------------------------------------------------------------
   Canon preview — full top-10 numbered ledger.
------------------------------------------------------------ */
function CanonPreview() {
  const top = [
  { title: "Abbey Road", artist: "The Beatles", year: 1969, picks: 28 },
  { title: "Kind of Blue", artist: "Miles Davis", year: 1959, picks: 24 },
  { title: "Pet Sounds", artist: "The Beach Boys", year: 1966, picks: 22 },
  { title: "The Low End Theory", artist: "A Tribe Called Quest", year: 1991, picks: 19 },
  { title: "Ziggy Stardust", artist: "David Bowie", year: 1972, picks: 17 },
  { title: "Hounds of Love", artist: "Kate Bush", year: 1985, picks: 16 },
  { title: "Bitches Brew", artist: "Miles Davis", year: 1970, picks: 15 },
  { title: "Selected Ambient Works 85–92", artist: "Aphex Twin", year: 1992, picks: 14 },
  { title: "Tender Buttons", artist: "Broadcast", year: 2005, picks: 13 },
  { title: "Amnesiac", artist: "Radiohead", year: 2001, picks: 12 }];

  const maxPicks = top[0].picks;
  return (
    <div style={{
      width: "100%",
      background: "var(--wimb-bg-2)",
      border: "1px solid var(--wimb-line)",
      borderRadius: 6,
      padding: "8px 0"
    }}>
      {top.map((r, i) =>
      <div key={i} style={{
        display: "grid",
        gridTemplateColumns: "32px minmax(0, 1fr) 56px 90px",
        alignItems: "center",
        gap: 16,
        padding: "10px 20px",
        borderBottom: i === top.length - 1 ? "none" : "1px solid var(--wimb-line)"
      }}>
          <div style={{
          fontFamily: "var(--wimb-font-mono)",
          fontSize: 12, color: "var(--wimb-fg-3)",
          fontVariantNumeric: "tabular-nums"
        }}>{String(i + 1).padStart(2, "0")}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{
            fontSize: 15, color: "var(--wimb-fg-0)",
            letterSpacing: "-0.010em",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
          }}>{r.title}</div>
            <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
          }}>{r.artist}</div>
          </div>
          <div style={{
          fontSize: 12, color: "var(--wimb-fg-3)",
          letterSpacing: "-0.010em",
          fontVariantNumeric: "tabular-nums"
        }}>{r.year}</div>
          {/* Pick-count bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
            flex: 1, height: 4, background: "var(--wimb-line)",
            borderRadius: 2, overflow: "hidden"
          }}>
              <div style={{
              width: `${r.picks / maxPicks * 100}%`,
              height: "100%", background: "var(--wimb-fg-4)"
            }} />
            </div>
            <div style={{
            fontSize: 12, color: "var(--wimb-fg-0)",
            letterSpacing: "-0.010em",
            fontVariantNumeric: "tabular-nums", minWidth: 24, textAlign: "right"
          }}>{r.picks}</div>
          </div>
        </div>
      )}
    </div>);

}

function ThreeDoorways({ go }) {
  return (
    <>
      <DoorwayRow
        index={1}
        bg="bg-1"
        eyebrow="The pickers"
        title="Find the person, see the bag."
        blurb="Musicians, filmmakers, athletes, comedians, novelists and DJs — 575 of them, each given one bag and forty minutes to talk about the records they pulled off the shelves. Bill Hader on Abbey Road. Iggy Pop on Hank Williams. Fiona Apple on Sly Stone."
        ctaText="Browse 575 pickers"
        ctaHref="Curators page.html"
        onCta={(e) => {if (typeof go === "function") {e.preventDefault();go("curators");}}}
        preview={<PickersPreview />} />
      

      <DoorwayRow
        index={2}
        bg="bg-0"
        flip
        eyebrow="The records"
        title="Every album, cross-referenced."
        blurb="The complete catalog of every record anyone has ever pulled out of the bag, sorted by genre, decade, label and pick count. Each sleeve links back to the picker who reached for it — and to everyone else who reached for the same record."
        ctaText="Browse 3,500 records"
        ctaHref="Albums browse page.html"
        onCta={(e) => {if (typeof go === "function") {e.preventDefault();go("albums");}}}
        preview={<RecordsPreview />} />
      

      <DoorwayRow
        index={3}
        bg="bg-1"
        eyebrow="The canon"
        title="The records they reach for first."
        blurb="No editorial, no algorithm. Just a ranked count of which sleeves show up most often when the cameras roll. Abbey Road leads the table at 28 picks. Kind of Blue at 24. Pet Sounds at 22. Then it gets interesting."
        ctaText="See the full canon"
        ctaHref="Canon page.html"
        onCta={(e) => {if (typeof go === "function") {e.preventDefault();go("canon");}}}
        preview={<CanonPreview />} />
      
    </>);

}

/* ============================================================
   The page
   ============================================================ */
function HomeWithPlayer({ go = () => {}, tweaks = {} }) {
  const [recordsOpen, setRecordsOpen] = useState(false);

  // ---- Tweak-driven values (with safe defaults) ----
  const atmosphere = tweaks.atmosphere || "subtle";   // off | quiet | subtle | loud
  const accent     = tweaks.accent     || "clay";     // clay | ember | cool | mono
  const chartMode  = tweaks.chartMode  || "numerals"; // numerals | tilted | vinylPeek

  const accentColor = (ATMO_PALETTES[accent] || ATMO_PALETTES.clay).accent;

  // First 6 records on by default; rest revealed by the toggle.
  const visible = recordsOpen ? BAG_H : BAG_H.slice(0, 6);

  return (
    <div style={{
      background: "var(--wimb-bg-0)",
      fontFamily: "var(--wimb-font-sans)",
      // Atmosphere + accent push through CSS vars so any descendant
      // referencing --wimb-fg-4 picks them up automatically.
      "--wimb-fg-4": accentColor,
    }}>
      <Header active="Home" onNav={() => {}} />

      {/* ================== HERO (bg-0, atmospheric) ================== */}
      <div style={{
        position: "relative",
        padding: "120px var(--wimb-gutter) 96px",
        boxSizing: "border-box",
        overflow: "hidden"
      }}>
        {/* Drifting records — subtle red/blue concentric rings traversing the hero */}
        <DriftingRecords intensity={atmosphere} palette={accent} />

        {/* Atmospheric blurred-cover backdrop — ports the album-page DNA */}
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${ALBUM_COVER_H})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(160px) saturate(0.4)",
          opacity: 0.10, transform: "scale(1.15)",
          zIndex: 0
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(13,13,13,0.4) 0%, var(--wimb-bg-0) 100%)",
          zIndex: 1
        }} />

        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 style={{
            margin: 0,
            fontWeight: 400, fontSize: 88, lineHeight: "80px",
            letterSpacing: "-0.020em",
            color: "var(--wimb-fg-0)",
            maxWidth: 900
          }}>An archive of music-<wbr />obsessives and the records they love.</h1>

          <p style={{
            margin: "32px 0 0",
            maxWidth: 700,
            fontSize: 32, lineHeight: "40px",
            letterSpacing: "-0.020em",
            color: "var(--wimb-fg-2)"
          }}>989 episodes of Amoeba Music's long-running Youtube series — every album, every curator, searchable and browseable.</p>

          <div style={{
            marginTop: 56,
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32,
            maxWidth: 900
          }}>
            <p style={{ margin: 0, fontSize: 16, lineHeight: "24px", letterSpacing: "-0.010em", color: "var(--wimb-fg-2)" }}>
              Musicians, filmmakers, athletes, comedians — all asked the same question: what's in your bag? The answers reveal more about taste than any algorithm could. There's no curation here, no editorial agenda. Just people who love music, on camera, in a record store.
            </p>
            <p style={{ margin: 0, fontSize: 16, lineHeight: "24px", letterSpacing: "-0.010em", color: "var(--wimb-fg-2)" }}>
              5,300+ records. 575 pickers. One record store in Hollywood. This is what they loved. Every pick logged, every album linked, every picker cross-referenced. The archive doesn't sleep — it just keeps counting.
            </p>
          </div>
        </div>
      </div>

      {/* ================== THREE DOORWAYS ================== */}
      <ThreeDoorways go={go} />

      {/* ================== FEATURED EPISODE (bg-1, cinematic) ================== */}
      <FeaturedEpisode go={go} />

      {/* ================== RECORDS THEY PICKED (bg-0) ================== */}
      <section style={{
        padding: "96px var(--wimb-gutter)"
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <Eyebrow>Most-picked records</Eyebrow>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>
              The records the most curators reach for
            </div>
            <div style={{ flex: 1 }} />
            <a
              href="#"
              onClick={(e) => {e.preventDefault();go("albums");}}
              style={{ fontSize: 14, color: "var(--wimb-fg-1)", letterSpacing: "-0.010em", cursor: "pointer" }}>
              Browse all 3,500 →</a>
          </div>

          {/* Featured 3-up — full-width chart trio with big rank numerals.
              Cover rendering varies by chartMode tweak.                   */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 32, marginTop: 24
          }}>
            {[
            { rank: 1, title: "Abbey Road", artist: "The Beatles", year: 1969, picks: 28 },
            { rank: 2, title: "Kind of Blue", artist: "Miles Davis", year: 1959, picks: 24 },
            { rank: 3, title: "The Low End Theory", artist: "A Tribe Called Quest", year: 1991, picks: 19 }].
            map((r, i) => {
              // Tilted: subtle hand-laid rotations on the cover only.
              const tilt = chartMode === "tilted"
                ? [{ rot: -3, ty: -4 }, { rot: 1.5, ty: 4 }, { rot: -2, ty: -2 }][i]
                : { rot: 0, ty: 0 };
              const showVinyl = chartMode === "vinyl peek";
              return (
            <a key={r.rank} href="#" onClick={(e) => {e.preventDefault();go("album");}}
            style={{
              display: "flex", flexDirection: "column",
              textDecoration: "none", color: "inherit"
            }}>
                {/* Chart-position strip above the cover */}
                <div style={{
                display: "flex", alignItems: "baseline", gap: 12,
                paddingBottom: 12, marginBottom: 16,
                borderBottom: "1px solid var(--wimb-line)"
              }}>
                  <div style={{
                  fontFamily: "var(--wimb-font-display)",
                  fontSize: 72, lineHeight: "64px",
                  color: "var(--wimb-fg-0)",
                  letterSpacing: "-0.020em",
                  fontVariantNumeric: "tabular-nums"
                }}>{String(r.rank).padStart(2, "0")}</div>
                  <div style={{ flex: 1 }} />
                  <div style={{
                  fontSize: 12, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                  fontVariantNumeric: "tabular-nums"
                }}>{r.picks} picks</div>
                </div>
                {/* Cover area — overflow:visible to allow vinyl to peek
                    out from behind the sleeve in vinylPeek mode. */}
                <div style={{
                  position: "relative",
                  width: "100%", aspectRatio: "1 / 1",
                }}>
                  {showVinyl && (
                    <div style={{
                      position: "absolute",
                      left: "20%", top: 0,
                      width: "100%", aspectRatio: "1 / 1",
                      borderRadius: "50%",
                      background: `radial-gradient(circle, #0D0D0D 18%, #1C1C1C 19%, #1C1C1C 100%)`,
                      boxShadow: "inset 0 0 0 1px rgba(60,60,60,0.4)",
                    }}>
                      {[0.4, 0.55, 0.7, 0.86].map((rad, j) => (
                        <div key={j} style={{
                          position: "absolute", inset: `${(1 - rad) * 50}%`,
                          borderRadius: "50%",
                          border: "1px solid rgba(60,60,60,0.35)",
                        }} />
                      ))}
                      <div style={{
                        position: "absolute", inset: "42%",
                        borderRadius: "50%",
                        background: accentColor,
                      }} />
                      <div style={{
                        position: "absolute", inset: "47%",
                        borderRadius: "50%",
                        background: "var(--wimb-bg-0)",
                      }} />
                    </div>
                  )}
                  <div style={{
                    position: "relative",
                    width: "100%", height: "100%",
                    background: `url(${ALBUM_COVER_H}) center / cover no-repeat`,
                    borderRadius: 3,
                    boxShadow: "0 12px 36px rgba(0,0,0,0.5)",
                    transform: `rotate(${tilt.rot}deg) translateY(${tilt.ty}px)`,
                    transition: "transform 300ms cubic-bezier(0.2,0,0.2,1)",
                  }} />
                </div>
                {/* Caption */}
                <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{
                  fontWeight: 700, fontSize: 18, lineHeight: "22px",
                  color: "var(--wimb-fg-0)", letterSpacing: "-0.010em"
                }}>{r.title}</div>
                  <div style={{
                  fontSize: 14, color: "var(--wimb-fg-2)",
                  letterSpacing: "-0.010em"
                }}>{r.artist}</div>
                  <div style={{
                  marginTop: 4,
                  fontSize: 12, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                  fontVariantNumeric: "tabular-nums"
                }}>{r.year}</div>
                </div>
              </a>
            );})}
          </div>

          {/* 4-up grids — first row always, second row gated */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32, marginTop: 16 }}>
            {visible.slice(2, 6).map((a) =>
            <AlbumCard key={a.title} cover={ALBUM_COVER_H} {...a} onClick={() => go("album")} />
            )}
          </div>
          {recordsOpen &&
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
              {visible.slice(6, 10).map((a) =>
            <AlbumCard key={a.title} cover={ALBUM_COVER_H} {...a} onClick={() => go("album")} />
            )}
            </div>
          }

          {/* Show / collapse toggle */}
          <div style={{ marginTop: 24 }}>
            {!recordsOpen ?
            <button
              onClick={() => setRecordsOpen(true)}
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                height: 36, padding: "0 16px",
                background: "transparent",
                border: "1px solid var(--wimb-line)", borderRadius: 6,
                color: "var(--wimb-fg-1)", cursor: "pointer",
                fontFamily: "var(--wimb-font-sans)", fontSize: 14,
                letterSpacing: "-0.010em"
              }}>
              
                Show 4 more records
                <span style={{ color: "var(--wimb-fg-3)" }}>+4 of 10 shown</span>
                <span style={{ marginLeft: 4 }}>↓</span>
              </button> :

            <button
              onClick={() => setRecordsOpen(false)}
              style={{
                background: "transparent", border: "none",
                padding: 0,
                color: "var(--wimb-fg-3)", cursor: "pointer",
                fontFamily: "var(--wimb-font-sans)", fontSize: 12,
                letterSpacing: "-0.010em"
              }}>
              ↑ Collapse</button>
            }
          </div>
        </div>
      </section>

      {/* ================== ABOUT AMOEBA (bg-1, gallery) ================== */}
      <AboutAmoeba />

      <Footer />

      <style>{`
        @keyframes wimb-spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }
        @keyframes wimb-drift-r {
          from { transform: translateX(-60vw); }
          to   { transform: translateX(140vw); }
        }
        @keyframes wimb-drift-l {
          from { transform: translateX(140vw); }
          to   { transform: translateX(-60vw); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="wimb-drift-r"], [style*="wimb-drift-l"] { animation: none !important; }
        }
      `}</style>
    </div>);

}

Object.assign(window, { HomeWithPlayer });