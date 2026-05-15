/* eslint-disable */
/* ============================================================
   ALBUM V2 — Side-rail metadata (Discogs-leaning)
   ------------------------------------------------------------
   Hypothesis: a record IS its metadata. The page becomes a
   cataloguer's view — left rail is a sticky data sheet
   (release info, format, label, credits, links), right column
   is the picks ledger: every picker as a row with episode
   thumbnail, timestamp into the YT video, and the quote
   inline. Dense, archival, scan-friendly. Embraces the
   "1px line everywhere" rule hard.
   ============================================================ */

const ALBUM_COVER_V2 = "assets/images/album-abbey-road.png";
const CURATOR_SM_V2  = "assets/images/curator-portrait.png";
const YT_THUMB_V2    = "assets/images/youtube-thumbnail.jpg";

const META_V2 = [
  ["Artist",       "The Beatles"],
  ["Released",     "26 September 1969"],
  ["Recorded",     "Feb – Aug 1969, EMI Studios, London"],
  ["Label",        "Apple Records · PCS 7088"],
  ["Producer",     "George Martin"],
  ["Format",       "LP, gatefold, 33⅓ rpm"],
  ["Length",       "47:23"],
  ["Genre",        "Rock · Pop"],
  ["Personnel",    "Lennon, McCartney, Harrison, Starr"],
];

const PICKS_V2 = [
  {
    name: "Bill Hader",
    role: "Actor · Comedian & Writer",
    ep: "#214",
    date: "Feb 12, 2019",
    timestamp: "07:42",
    side: "B",
    track: "Because",
    quote: "I bought this when I was twelve and didn't understand side two. Now I think side two is the entire point.",
  },
  {
    name: "Arlo Parks",
    role: "Singer · Songwriter",
    ep: "#647",
    date: "Aug 03, 2022",
    timestamp: "12:18",
    side: "B",
    track: "Here Comes the Sun",
    quote: "The song I put on when I need to forgive myself for something.",
  },
  {
    name: "Andrew W.K.",
    role: "Musician · Producer",
    ep: "#311",
    date: "Apr 21, 2020",
    timestamp: "04:55",
    side: "B",
    track: "Because",
    quote: "Three voices, no irony, ninety seconds. People forget the Beatles could just do that.",
  },
  {
    name: "Black Pumas",
    role: "Band · Soul / Rock",
    ep: "#502",
    date: "Jan 18, 2022",
    timestamp: "09:11",
    side: "B",
    track: "The medley",
    quote: "We learned how to sequence a record from this thing.",
  },
];

function AlbumV2() {
  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="Albums" onNav={() => {}} />

      {/* Top strip — title + nav */}
      <div style={{
        borderBottom: "1px solid var(--wimb-line)",
        padding: "16px var(--wimb-gutter)",
        display: "flex", alignItems: "center", gap: 16,
        background: "var(--wimb-bg-1)",
        fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",
      }}>
        <a style={{ color: "var(--wimb-fg-2)" }}>← Albums</a>
        <span>·</span>
        <span>Record #0647</span>
        <span>·</span>
        <span style={{ color: "var(--wimb-fg-0)" }}>The Beatles — Abbey Road</span>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", gap: 16 }}>
          <a style={{ color: "var(--wimb-fg-3)" }}>← Previous (Aja)</a>
          <a style={{ color: "var(--wimb-fg-3)" }}>Next (OK Computer) →</a>
        </div>
      </div>

      {/* ---------- TWO-COLUMN BODY ---------- */}
      <div style={{
        padding: "64px var(--wimb-gutter) 120px",
        display: "grid", gridTemplateColumns: "360px 1fr",
        gap: 80,
        alignItems: "flex-start",
      }}>
        {/* ---- LEFT RAIL — DATA SHEET ---- */}
        <aside style={{ position: "sticky", top: 88, display: "flex", flexDirection: "column", gap: 32 }}>
          <div style={{
            width: 360, height: 360,
            borderRadius: 3,
            background: `url(${ALBUM_COVER_V2}) center / cover no-repeat`,
            boxShadow: "var(--wimb-shadow-vinyl)",
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h1 style={{
              margin: 0, fontWeight: 400,
              fontSize: 40, lineHeight: "44px",
              letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
            }}>Abbey Road</h1>
            <div style={{ fontSize: 22, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em", fontWeight: 700 }}>The Beatles</div>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>1969 · 4× picked · rank #27</div>
          </div>

          {/* The data sheet */}
          <div style={{
            borderTop: "1px solid var(--wimb-line)",
            display: "flex", flexDirection: "column",
          }}>
            {META_V2.map(([k, v]) => (
              <div key={k} style={{
                display: "grid", gridTemplateColumns: "100px 1fr", gap: 16,
                padding: "12px 0",
                borderBottom: "1px solid var(--wimb-line)",
                fontSize: 12, lineHeight: "16px", letterSpacing: "-0.010em",
              }}>
                <div style={{ color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>{k}</div>
                <div style={{ color: "var(--wimb-fg-0)" }}>{v}</div>
              </div>
            ))}
          </div>

          {/* Outbound */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Button variant="primary" style={{ width: "100%", justifyContent: "center" }}>Listen on Spotify</Button>
            <Button arrow style={{ width: "100%", justifyContent: "center" }}>Discogs · PCS 7088</Button>
            <Button arrow style={{ width: "100%", justifyContent: "center" }}>Apple Music</Button>
            <Button arrow style={{ width: "100%", justifyContent: "center" }}>Wikipedia</Button>
          </div>
        </aside>

        {/* ---- RIGHT COLUMN — PICKS LEDGER ---- */}
        <main style={{ display: "flex", flexDirection: "column", gap: 48, minWidth: 0 }}>
          {/* Picks ledger header */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Eyebrow>Picked by · 4 curators</Eyebrow>
            <p style={{
              margin: 0, fontSize: 22, lineHeight: "30px",
              letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
              maxWidth: 640,
            }}>
              Four pickers brought this record into Amoeba between 2014 and 2022. Each entry below links to the exact moment in the episode where they pulled it out of the bag.
            </p>
          </div>

          {/* Picks rows */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* Column headers */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "80px 1fr 1.2fr 120px",
              gap: 24,
              padding: "12px 0",
              borderBottom: "1px solid var(--wimb-line)",
              fontSize: 12, color: "var(--wimb-fg-3)",
              letterSpacing: "-0.010em",
            }}>
              <div>Ep</div>
              <div>Picker</div>
              <div>What they said</div>
              <div style={{ textAlign: "right" }}>Watch</div>
            </div>

            {PICKS_V2.map((p) => (
              <div key={p.ep} style={{
                display: "grid",
                gridTemplateColumns: "80px 1fr 1.2fr 120px",
                gap: 24,
                padding: "24px 0",
                borderBottom: "1px solid var(--wimb-line)",
                alignItems: "flex-start",
              }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "var(--wimb-fg-0)", letterSpacing: "-0.010em" }}>{p.ep}</div>
                  <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>{p.date}</div>
                </div>

                <div style={{ display: "flex", gap: 12, alignItems: "flex-start", minWidth: 0 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%",
                    backgroundImage: `url(${CURATOR_SM_V2})`,
                    backgroundSize: "cover", backgroundPosition: "center",
                    flexShrink: 0,
                  }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
                    <a style={{ fontWeight: 700, fontSize: 16, color: "var(--wimb-fg-0)", letterSpacing: "-0.010em", cursor: "pointer" }}>{p.name}</a>
                    <div style={{ fontSize: 12, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>{p.role}</div>
                    <div style={{ marginTop: 8, fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>
                      Side {p.side} · {p.track}
                    </div>
                  </div>
                </div>

                <div style={{
                  fontSize: 16, lineHeight: "24px",
                  letterSpacing: "-0.010em", color: "var(--wimb-fg-1)",
                  textWrap: "pretty",
                  borderLeft: "1px solid var(--wimb-line)",
                  paddingLeft: 20,
                }}>
                  <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
                  {p.quote}
                  <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
                </div>

                <a style={{
                  display: "flex", flexDirection: "column", gap: 6,
                  alignItems: "flex-end", textAlign: "right",
                  cursor: "pointer",
                }}>
                  <div style={{
                    width: 120, height: 68,
                    borderRadius: 4,
                    background: `url(${YT_THUMB_V2}) center / cover no-repeat`,
                    position: "relative",
                  }}>
                    <div style={{
                      position: "absolute", right: 4, bottom: 4,
                      background: "rgba(13,13,13,0.85)",
                      padding: "2px 6px", borderRadius: 3,
                      fontSize: 11, color: "var(--wimb-fg-0)",
                      fontVariantNumeric: "tabular-nums",
                    }}>{p.timestamp}</div>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>
                    Watch ↗
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Tracklist (compact) + alongside row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginTop: 32 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <Eyebrow>Tracklist</Eyebrow>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {[
                  ["A1","Come Together","4:19"],
                  ["A2","Something","3:03"],
                  ["A3","Maxwell's Silver Hammer","3:27"],
                  ["A4","Oh! Darling","3:26"],
                  ["A5","Octopus's Garden","2:51"],
                  ["A6","I Want You (She's So Heavy)","7:47"],
                  ["B1","Here Comes the Sun","3:05"],
                  ["B2","Because","2:45"],
                  ["B3","You Never Give Me Your Money","4:02"],
                  ["B4","Sun King","2:26"],
                  ["B5","Mean Mr. Mustard / Polythene Pam","2:18"],
                  ["B6","Bathroom Window / Golden Slumbers","3:28"],
                  ["B7","Carry That Weight / The End / Her Majesty","4:18"],
                ].map((row, i, arr) => (
                  <div key={row[0]} style={{
                    display: "grid", gridTemplateColumns: "32px 1fr auto",
                    alignItems: "center", padding: "10px 0",
                    borderBottom: i === arr.length - 1 ? "none" : "1px solid var(--wimb-line)",
                    fontSize: 14, letterSpacing: "-0.010em",
                  }}>
                    <span style={{ color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums" }}>{row[0]}</span>
                    <span style={{ color: "var(--wimb-fg-0)" }}>{row[1]}</span>
                    <span style={{ color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums" }}>{row[2]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <Eyebrow>Often picked alongside</Eyebrow>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {[
                  ["Pet Sounds", "The Beach Boys", "1966", "5"],
                  ["Kind of Blue", "Miles Davis", "1959", "4"],
                  ["The Low End Theory", "A Tribe Called Quest", "1991", "3"],
                  ["Hounds of Love", "Kate Bush", "1985", "3"],
                  ["OK Computer", "Radiohead", "1997", "3"],
                  ["Aja", "Steely Dan", "1977", "2"],
                ].map((row, i, arr) => (
                  <a key={row[0]} style={{
                    display: "grid", gridTemplateColumns: "1fr auto auto",
                    alignItems: "center", padding: "12px 0", gap: 16,
                    borderBottom: i === arr.length - 1 ? "none" : "1px solid var(--wimb-line)",
                    fontSize: 14, letterSpacing: "-0.010em",
                    cursor: "pointer",
                  }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <span style={{ color: "var(--wimb-fg-0)", fontWeight: 700 }}>{row[0]}</span>
                      <span style={{ color: "var(--wimb-fg-2)" }}>{row[1]}</span>
                    </div>
                    <span style={{ color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums" }}>{row[2]}</span>
                    <span style={{ color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums", minWidth: 24, textAlign: "right" }}>{row[3]}×</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}

Object.assign(window, { AlbumV2 });
