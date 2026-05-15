/* eslint-disable */
/* ============================================================
   CuratorDetail — /curator/:id
   ------------------------------------------------------------
   The single-picker page. Bill Hader stands in for the dataset
   since we have his portrait + quote + episode metadata
   already. Layout follows the established design language:

     1. Hero — big portrait + name + role + episode credit
     2. Bio + their episode link out to YouTube
     3. Their bag — 14 records, grid
     4. A pull quote pinned to one record
     5. Other pickers in the same room → back to /curators

   Every "record" stays on the synthetic Abbey Road cover for
   now; once real cover art is wired in, swap the data only.
   ============================================================ */

const ALBUM_COVER_CD = "assets/images/album-abbey-road.png";
const CURATOR_LG_CD = "assets/images/curator-portrait-large.png";
const CURATOR_SM_CD = "assets/images/curator-portrait.png";
const YT_THUMB_CD = "assets/images/youtube-thumbnail.jpg";

/* ============================================================
   Data — Bill Hader's bag.
   ============================================================ */
const CURATOR_CD = {
  name: "Bill Hader",
  role: ["Actor", "Comedian & writer"],
  knownFor: "Saturday Night Live · Barry",
  episode: "Episode #214",
  date: "February 2019",
  pickedOn: "January 2025",
  views: "2.1M",
  runtime: "14:38",
  youtube: "https://www.youtube.com/channel/UC9DkCKm4_VDztRRyge4mCJQ",
  bio: [
  "William Thomas Hader Jr. is an American actor, comedian, screenwriter, and producer. He was a cast member on the NBC sketch comedy series Saturday Night Live from 2005 to 2013, for which he received four Primetime Emmy Award nominations and a Peabody Award. He became known for his impressions and especially for his work on the Weekend Update segments, where he played Stefon, a flamboyant New York City nightclub tour guide.",
  "Hader grew up in Tulsa, Oklahoma, the eldest of three children, and dropped out of college to move to Los Angeles in 1999. He worked as a production assistant on films including Iron Chef America and was eventually discovered by Megan Mullally at a sketch show called Maybe Lucky. Lorne Michaels hired him for SNL six weeks later, where he would stay for eight seasons.",
  "Since leaving SNL in 2013 he has co-created the HBO dark comedy Barry, in which he plays a hitman who falls into an LA acting class. The series ran for four seasons through 2023 and earned Hader two Primetime Emmy Awards for Outstanding Lead Actor in a Comedy Series. He has also voiced characters in Inside Out and Pixar's Toy Story franchise, and appeared in Trainwreck, Cloudy with a Chance of Meatballs, and It Chapter Two.",
  "His record collection skews toward jazz, hardcore punk, and ECM-era ambient — three things he describes as having taught him about pacing. In his What's In My Bag? episode he pulls Kind of Blue out of the bag first and calls it the one record he would keep if he could only keep one."],

  // The bag — picked records, with the one quoted in the show flagged.
  bag: [
  { title: "Kind of Blue", artist: "Miles Davis", year: 1959, genre: "Jazz", timestamp: "01:24",
    quote: "If you only own one jazz record, this is the one. I don't think there's a curator on the show who doesn't pull it out eventually." },
  { title: "Abbey Road", artist: "The Beatles", year: 1969, genre: "Rock", timestamp: "03:18",
    quote: "I bought this when I was twelve and didn't understand side two. Now I think side two is the entire point — it's the first time pop music tried to be a novel and got away with it." },
  { title: "3 Feet High and Rising", artist: "De La Soul", year: 1989, genre: "Hip-hop", timestamp: "05:46",
    quote: "These guys sampled like jazz musicians. They picked records nobody else would touch and made it sound like the whole world was their basement." },
  { title: "Ziggy Stardust", artist: "David Bowie", year: 1972, genre: "Rock" },
  { title: "Double Nickels on the Dime", artist: "Minutemen", year: 1984, genre: "Hardcore", timestamp: "07:51",
    quote: "Eight minutes per side and they cram a year of touring into it. I put this on when I need to remember that hardcore can have wit." },
  { title: "Songs in the Key of Life", artist: "Stevie Wonder", year: 1976, genre: "Soul" },
  { title: "Bitches Brew", artist: "Miles Davis", year: 1970, genre: "Jazz fusion" },
  { title: "OK Computer", artist: "Radiohead", year: 1997, genre: "Rock" },
  { title: "The Low End Theory", artist: "A Tribe Called Quest", year: 1991, genre: "Hip-hop", timestamp: "10:22",
    quote: "Q-Tip's voice is the instrument. Half the bass lines on this record are him going 'huh' between the actual bass. I learned timing from this." },
  { title: "Loveless", artist: "My Bloody Valentine", year: 1991, genre: "Shoegaze" },
  { title: "Maggot Brain", artist: "Funkadelic", year: 1971, genre: "Funk" },
  { title: "Pet Sounds", artist: "The Beach Boys", year: 1966, genre: "Pop" },
  { title: "A Love Supreme", artist: "John Coltrane", year: 1965, genre: "Jazz" },
  { title: "Sketches of Spain", artist: "Miles Davis", year: 1960, genre: "Jazz" }]

  // Crude tally for the meta strip
  // (computed below)
};

/* ============================================================
   BioBlock — multi-paragraph bio with a "Show more" toggle.
   ============================================================ */
function BioBlock({ paragraphs }) {
  const [open, setOpen] = useState(false);
  const visible = open ? paragraphs : paragraphs.slice(0, 1);
  const collapsedExtras = paragraphs.length - 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
      {visible.map((p, i) =>
      <p key={i} style={{
        margin: 0,
        fontSize: 16, lineHeight: "26px",
        letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
        textWrap: "pretty"
      }}>{p}</p>
      )}
      {paragraphs.length > 1 &&
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{
          alignSelf: "flex-start",
          background: "transparent", border: "none", padding: 0,
          marginTop: 4,
          color: "var(--wimb-fg-1)",
          fontFamily: "var(--wimb-font-sans)",
          fontSize: 14, letterSpacing: "-0.010em",
          textDecoration: "underline",
          textDecorationColor: "var(--wimb-line-strong)",
          textUnderlineOffset: 4,
          cursor: "pointer"
        }}>
        
          {open ?
        "Show less" :
        `Show more${collapsedExtras > 0 ? ` (${collapsedExtras} more paragraph${collapsedExtras === 1 ? "" : "s"})` : ""}`}
        </button>
      }
    </div>);

}

/* ============================================================
   Tag — small uppercase-less meta chip used throughout.
   ============================================================ */
function CDMeta({ children }) {
  return (
    <span style={{
      fontSize: 11, color: "var(--wimb-fg-3)",
      letterSpacing: "-0.010em"
    }}>{children}</span>);

}

/* ============================================================
   BagCard — one of the 14 records, used in the picks grid.
   Highlights the `featured` pick with the pull-quote.
   ============================================================ */
function BagCard({ r, onOpen }) {
  return (
    <a href="#" onClick={(e) => {e.preventDefault();onOpen && onOpen();}}
    style={{
      display: "flex", flexDirection: "column", gap: 10,
      textDecoration: "none", color: "inherit"
    }}>
      <div style={{
        position: "relative",
        width: "100%", aspectRatio: "1 / 1",
        background: `url(${ALBUM_COVER_CD}) center / cover no-repeat`,
        borderRadius: 3,
        boxShadow: "0 10px 28px rgba(0,0,0,0.5)"
      }}>
        {r.featured &&
        <div style={{
          position: "absolute", left: 8, top: 8,
          padding: "3px 8px",
          background: "var(--wimb-fg-0)",
          color: "var(--wimb-bg-0)",
          borderRadius: 3,
          fontSize: 11, fontWeight: 700,
          letterSpacing: "-0.010em"
        }}>Quoted</div>
        }
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={{
          fontWeight: 700, fontSize: 14, lineHeight: "18px",
          color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
        }}>{r.title}</div>
        <div style={{
          fontSize: 12, color: "var(--wimb-fg-2)",
          letterSpacing: "-0.010em",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
        }}>{r.artist}</div>
        <div style={{
          marginTop: 2,
          fontSize: 11, color: "var(--wimb-fg-3)",
          letterSpacing: "-0.010em",
          fontVariantNumeric: "tabular-nums"
        }}>{r.year} · {r.genre}</div>
      </div>
    </a>);

}

/* ============================================================
   Related pickers — a tight strip back to /curators.
   ============================================================ */
const CD_RELATED = [
{ name: "Iggy Pop", role: "Musician", picks: 7 },
{ name: "Fiona Apple", role: "Musician", picks: 8 },
{ name: "DJ Premier", role: "DJ", picks: 9 },
{ name: "Brittany Howard", role: "Musician", picks: 7 },
{ name: "Bill Plympton", role: "Filmmaker", picks: 5 },
{ name: "Andrew W.K.", role: "Musician", picks: 11 }];


const CD_AV_PALETTES = [
{ bg: "#7A6E62", fg: "#0D0D0D" },
{ bg: "#F0ECE4", fg: "#2C2520" },
{ bg: "#3E342A", fg: "#F0ECE4" },
{ bg: "#A89A8A", fg: "#0D0D0D" },
{ bg: "#1C1C1C", fg: "#7A6E62" },
{ bg: "#DAD6CE", fg: "#3E342A" }];


function relatedInitials(name) {
  return name.
  split(/[\s.]+/).
  filter(Boolean).
  slice(0, 2).
  map((w) => w[0]).
  join("").
  toUpperCase();
}

function relatedPalette(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = h * 31 + name.charCodeAt(i) | 0;
  return CD_AV_PALETTES[Math.abs(h) % CD_AV_PALETTES.length];
}

/* ============================================================
   The page
   ============================================================ */
function CuratorDetail() {
  const c = CURATOR_CD;
  const goAlbum = () => {window.location.href = "Album page with player.html";};
  const goCurators = () => {window.location.href = "Curators page.html";};

  // Top genres in this picker's bag
  const genreTally = useMemo(() => {
    const m = new Map();
    c.bag.forEach((r) => m.set(r.genre, (m.get(r.genre) || 0) + 1));
    return [...m.entries()].
    map(([name, n]) => ({ name, n })).
    sort((a, b) => b.n - a.n).
    slice(0, 3);
  }, []);

  // Records the picker quoted on camera — for the "What they said" ledger.
  const quoted = useMemo(() => c.bag.filter((r) => r.quote), []);

  const featured = c.bag.find((r) => r.featured);

  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="Curators" />

      {/* ================== STICKY BREADCRUMB ================== */}
      <div style={{
        position: "sticky", top: 64, zIndex: 8,
        background: "var(--wimb-bg-1)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "12px var(--wimb-gutter)",
        display: "flex", alignItems: "center", gap: 14
      }}>
        <a href="Curators page.html" onClick={(e) => {e.preventDefault();goCurators();}}
        style={{
          fontSize: 12, color: "var(--wimb-fg-2)",
          letterSpacing: "-0.010em"
        }}>← All curators</a>
        <span style={{ color: "var(--wimb-fg-3)", fontSize: 12 }}>·</span>
        <span style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>
          The pickers / {c.name}
        </span>
      </div>

      {/* ================== HERO ================== */}
      <section style={{
        position: "relative",
        padding: "96px var(--wimb-gutter)",
        overflow: "hidden"
      }}>
        {/* Atmospheric portrait blur */}
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${CURATOR_LG_CD})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(180px) saturate(0.35)",
          opacity: 0.22, transform: "scale(1.15)",
          zIndex: 0
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(13,13,13,0.4) 0%, var(--wimb-bg-0) 100%)",
          zIndex: 1
        }} />

        <div style={{
          position: "relative", zIndex: 2,
          display: "grid",
          gridTemplateColumns: "280px 1fr",
          gap: 64, alignItems: "start"
        }}>
          {/* Portrait */}
          <div style={{
            width: 280, height: 280, flexShrink: 0,
            borderRadius: "50%",
            backgroundImage: `url(${CURATOR_SM_CD})`,
            backgroundSize: "cover", backgroundPosition: "center",
            boxShadow: "0 24px 56px rgba(0,0,0,0.5)",
            border: "1px solid var(--wimb-line)"
          }} />

          {/* Name + role + meta + bio */}
          <div style={{
            display: "flex", flexDirection: "column", gap: 20,
            minWidth: 0, maxWidth: 720
          }}>
            <h1 style={{
              margin: 0, fontWeight: 700,
              fontSize: 64, lineHeight: "68px",
              letterSpacing: "-0.025em", color: "var(--wimb-fg-0)",
              textWrap: "balance"
            }}>{c.name}</h1>

            {/* Role — middot-separated list */}
            <div style={{
              fontSize: 22, color: "var(--wimb-fg-2)",
              letterSpacing: "-0.010em"
            }}>{c.role.join(" · ")}</div>

            {/* Meta — date picked · album count */}
            <div style={{
              marginTop: 12,
              fontSize: 14, color: "var(--wimb-fg-3)",
              letterSpacing: "-0.010em"
            }}>{c.pickedOn} · {c.bag.length} albums picked</div>

            {/* Bio — multi-paragraph with "Show more" toggle */}
            <BioBlock paragraphs={c.bio} />

            {/* Watch link */}
            <div style={{ marginTop: 12 }}>
              <a href={c.youtube} target="_blank" rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                fontSize: 16, color: "var(--wimb-fg-0)",
                letterSpacing: "-0.010em",
                textDecoration: "underline",
                textDecorationColor: "var(--wimb-line-strong)",
                textUnderlineOffset: 4
              }}>Watch on YouTube <span style={{ fontSize: 14 }}>↗</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* ================== EPISODE — just the watch card ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.1fr)",
          gap: 64, alignItems: "center"
        }}>
          {/* Left: eyebrow + headline + genre tally */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <CDMeta>The episode</CDMeta>
            <h2 style={{
              margin: 0, fontWeight: 400,
              fontSize: 40, lineHeight: "44px",
              letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
              textWrap: "balance"
            }}>{c.name}'s episode.</h2>
            <div style={{
              fontSize: 16, color: "var(--wimb-fg-2)",
              letterSpacing: "-0.010em"
            }}>{c.episode} · {c.date} · {c.views} views</div>

            {/* Genre tally */}
            <div style={{
              marginTop: 12,
              display: "flex", alignItems: "baseline", gap: 16, flexWrap: "wrap",
              paddingTop: 24, borderTop: "1px solid var(--wimb-line)"
            }}>
              <CDMeta>Genres in the bag</CDMeta>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {genreTally.map((g) =>
                <span key={g.name} style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "4px 10px",
                  border: "1px solid var(--wimb-line)",
                  borderRadius: 9999,
                  fontSize: 12, color: "var(--wimb-fg-1)",
                  letterSpacing: "-0.010em"
                }}>
                    {g.name}
                    <span style={{ color: "var(--wimb-fg-3)", fontFamily: "var(--wimb-font-mono)" }}>{g.n}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: episode thumbnail */}
          <a href={c.youtube} target="_blank" rel="noopener noreferrer"
          style={{ display: "block", textDecoration: "none", color: "inherit" }}>
            <div style={{
              position: "relative",
              aspectRatio: "16 / 9", width: "100%",
              borderRadius: 6, overflow: "hidden",
              background: `url(${YT_THUMB_CD}) center / cover no-repeat`,
              boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
              border: "1px solid var(--wimb-line)",
              cursor: "pointer"
            }}>
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(13,13,13,0.55) 100%)"
              }} />
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <div style={{
                  width: 88, height: 88, borderRadius: "50%",
                  background: "rgba(13,13,13,0.6)",
                  display: "flex", alignItems: "center", justifyContent: "center"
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
              <div style={{
                position: "absolute", left: 16, bottom: 16,
                background: "rgba(13,13,13,0.85)",
                padding: "4px 10px", borderRadius: 3,
                fontSize: 11, color: "var(--wimb-fg-0)",
                fontVariantNumeric: "tabular-nums",
                letterSpacing: "-0.010em"
              }}>{c.runtime}</div>
              <div style={{
                position: "absolute", right: 16, top: 16,
                background: "rgba(13,13,13,0.85)",
                padding: "6px 10px", borderRadius: 3,
                fontSize: 11, color: "var(--wimb-fg-0)",
                letterSpacing: "-0.010em"
              }}>Watch on Youtube ↗</div>
            </div>
          </a>
        </div>

        {/* What they said — quotes ledger for every record the picker
             talked about on camera. Each row deep-links to the timestamp. */}
        {quoted.length > 0 &&
        <div style={{
          marginTop: 96,
          paddingTop: 64,
          borderTop: "1px solid var(--wimb-line)"
        }}>
            <div style={{
            display: "flex", flexDirection: "column", gap: 8,
            marginBottom: 32
          }}>
              <h3 style={{
              margin: 0, fontWeight: 700,
              lineHeight: "36px",
              letterSpacing: "-0.020em", color: "var(--wimb-fg-0)", fontSize: "22px"
            }}>What {c.name} said · {quoted.length} records</h3>
              <CDMeta>Every quote links to the moment in the episode.</CDMeta>
            </div>

            {/* Column headers */}
            <div style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 2.4fr) 180px",
            gap: 32,
            paddingBottom: 12,
            borderBottom: "1px solid var(--wimb-line)"
          }}>
              <CDMeta>Record</CDMeta>
              <CDMeta>What he said</CDMeta>
              <div style={{ textAlign: "right" }}><CDMeta>Watch</CDMeta></div>
            </div>

            {/* Rows */}
            {quoted.map((r) =>
          <div key={r.title} style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 2.4fr) 180px",
            gap: 32,
            padding: "28px 0",
            borderBottom: "1px solid var(--wimb-line)",
            alignItems: "center"
          }}>
                {/* Record column */}
                <a href="Album page with player.html"
            onClick={(e) => {e.preventDefault();goAlbum();}}
            style={{
              display: "flex", gap: 16, alignItems: "center",
              textDecoration: "none", color: "inherit", minWidth: 0
            }}>
                  <div style={{
                width: 64, height: 64, flexShrink: 0,
                borderRadius: 3,
                background: `url(${ALBUM_COVER_CD}) center / cover no-repeat`,
                boxShadow: "0 6px 14px rgba(0,0,0,0.4)"
              }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                  fontWeight: 700, fontSize: 16, lineHeight: "20px",
                  color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
                }}>{r.title}</div>
                    <div style={{
                  fontSize: 13, color: "var(--wimb-fg-2)",
                  letterSpacing: "-0.010em",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
                }}>{r.artist}</div>
                    <CDMeta>{r.year} · {r.genre}</CDMeta>
                  </div>
                </a>

                {/* Quote column with left rule */}
                <blockquote style={{
              margin: 0, padding: "4px 0 4px 24px",
              borderLeft: "1px solid var(--wimb-line)",
              fontSize: 16, lineHeight: "26px",
              letterSpacing: "-0.010em", color: "var(--wimb-fg-1)",
              textWrap: "pretty",
              fontWeight: 400
            }}>
                  <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
                  {r.quote}
                  <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
                </blockquote>

                {/* Watch column */}
                <a href={c.youtube} target="_blank" rel="noopener noreferrer"
            style={{
              display: "flex", flexDirection: "column", gap: 8,
              alignItems: "flex-end", textAlign: "right",
              textDecoration: "none", color: "inherit"
            }}>
                  <div style={{
                position: "relative",
                width: 140, height: 79,
                borderRadius: 4, overflow: "hidden",
                background: `url(${YT_THUMB_CD}) center / cover no-repeat`,
                border: "1px solid var(--wimb-line)"
              }}>
                    <div style={{
                  position: "absolute", inset: 0,
                  background: "rgba(13,13,13,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                      <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: "rgba(13,13,13,0.7)",
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                        <div style={{
                      width: 0, height: 0,
                      borderLeft: "9px solid var(--wimb-fg-0)",
                      borderTop: "6px solid transparent",
                      borderBottom: "6px solid transparent",
                      marginLeft: 3
                    }} />
                      </div>
                    </div>
                    {r.timestamp &&
                <div style={{
                  position: "absolute", right: 4, bottom: 4,
                  background: "rgba(13,13,13,0.85)",
                  padding: "2px 6px", borderRadius: 3,
                  fontSize: 11, color: "var(--wimb-fg-0)",
                  fontVariantNumeric: "tabular-nums",
                  letterSpacing: "-0.010em"
                }}>{r.timestamp}</div>
                }
                  </div>
                  <CDMeta>Watch ↗</CDMeta>
                </a>
              </div>
          )}
          </div>
        }
      </section>
      {/* ================== THE BAG ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)"
      }}>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 16,
          marginBottom: 48,
          paddingBottom: 24, borderBottom: "1px solid var(--wimb-line)"
        }}>
          <Eyebrow>Everything in the bag</Eyebrow>
          <CDMeta>{c.bag.length} records · pulled off the shelves at Amoeba Hollywood</CDMeta>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
          columnGap: 24, rowGap: 48
        }}>
          {c.bag.map((r) =>
          <BagCard key={r.title} r={r} onOpen={goAlbum} />
          )}
        </div>
      </section>
      {/* ================== OTHER PICKERS ================== */}
      <section style={{ padding: "96px var(--wimb-gutter)" }}>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 16,
          marginBottom: 32
        }}>
          <Eyebrow>Other pickers</Eyebrow>
          <CDMeta>Six more bags. Find a thread.</CDMeta>
          <div style={{ flex: 1 }} />
          <a href="Curators page.html" onClick={(e) => {e.preventDefault();goCurators();}}
          style={{ fontSize: 14, color: "var(--wimb-fg-1)", letterSpacing: "-0.010em" }}>See all 575 →</a>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
          gap: 24
        }}>
          {CD_RELATED.map((p) => {
            const pal = relatedPalette(p.name);
            return (
              <a key={p.name} href="Curators page.html"
              onClick={(e) => {e.preventDefault();goCurators();}}
              style={{
                display: "flex", flexDirection: "column", gap: 12,
                textDecoration: "none", color: "inherit"
              }}>
                <div style={{
                  width: "100%", aspectRatio: "1 / 1",
                  borderRadius: "50%",
                  border: "1px solid var(--wimb-line)",
                  background: pal.bg,
                  color: pal.fg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontSize: "min(34%, 56px)",
                  letterSpacing: "-0.015em",
                  lineHeight: 1
                }}>{relatedInitials(p.name)}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <div style={{
                    fontWeight: 700, fontSize: 14, lineHeight: "18px",
                    color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
                  }}>{p.name}</div>
                  <CDMeta>{p.role} · {p.picks} picks</CDMeta>
                </div>
              </a>);

          })}
        </div>
      </section>

      {/* ================== CONTINUE ================== */}
      <section style={{ padding: "96px var(--wimb-gutter)" }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 16, textAlign: "center"
        }}>
          <CDMeta>Continue in the archive</CDMeta>
          <h2 style={{
            margin: 0, fontWeight: 400,
            fontSize: 56, lineHeight: "60px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)"
          }}>574 more bags.</h2>
          <p style={{
            margin: "8px 0 0", maxWidth: 480,
            fontSize: 16, lineHeight: "24px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)"
          }}>Every picker shows up alone, sits down in front of the camera, and unpacks a bag. The next one is one click away.</p>

          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <a href="Curators page.html" style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 24px",
              background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)",
              border: "none", borderRadius: 9999,
              fontFamily: "var(--wimb-font-sans)", fontSize: 14, fontWeight: 700,
              letterSpacing: "-0.010em"
            }}>Browse 575 pickers →</a>
            <a href="Albums browse page.html" style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 20px",
              background: "transparent", color: "var(--wimb-fg-0)",
              border: "1px solid var(--wimb-line)", borderRadius: 9999,
              fontFamily: "var(--wimb-font-sans)", fontSize: 14,
              letterSpacing: "-0.010em"
            }}>Browse 3,500 records →</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>);

}

Object.assign(window, { CuratorDetail });