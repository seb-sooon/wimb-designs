/* eslint-disable */
/* ============================================================
   ALBUM V1 — Editorial / long-form
   ------------------------------------------------------------
   Hypothesis: the album page's job isn't to sell a record, it's to
   answer "what did pickers say about this?". Treat each pick as a
   testimonial with full episode context. Vinyl-out-of-sleeve hero
   (the system's signature move), then a tracklist sitting opposite
   a "first picked / last picked" timeline, then pull-quotes per
   picker, then related picks. Stays inside the design system
   vocabulary — no new colors, no new shapes.
   ============================================================ */

const ALBUM_COVER_V1 = "assets/images/album-abbey-road.png";
const CURATOR_SM_V1  = "assets/images/curator-portrait.png";

const TRACKS_V1 = [
  { n: 1,  t: "Come Together",                       len: "4:19" },
  { n: 2,  t: "Something",                           len: "3:03" },
  { n: 3,  t: "Maxwell's Silver Hammer",             len: "3:27" },
  { n: 4,  t: "Oh! Darling",                         len: "3:26" },
  { n: 5,  t: "Octopus's Garden",                    len: "2:51" },
  { n: 6,  t: "I Want You (She's So Heavy)",         len: "7:47" },
  { n: 7,  t: "Here Comes the Sun",                  len: "3:05" },
  { n: 8,  t: "Because",                             len: "2:45" },
  { n: 9,  t: "You Never Give Me Your Money",        len: "4:02" },
  { n: 10, t: "Sun King",                            len: "2:26" },
  { n: 11, t: "Mean Mr. Mustard",                    len: "1:06" },
  { n: 12, t: "Polythene Pam",                       len: "1:12" },
  { n: 13, t: "She Came in Through the Bathroom Window", len: "1:57" },
  { n: 14, t: "Golden Slumbers",                     len: "1:31" },
  { n: 15, t: "Carry That Weight",                   len: "1:36" },
  { n: 16, t: "The End",                             len: "2:19" },
  { n: 17, t: "Her Majesty",                         len: "0:23" },
];

const PICKS_V1 = [
  {
    name: "Bill Hader",
    role: "Actor · Comedian & Writer",
    when: "Episode #214 · Feb 2019",
    quote: "I bought this when I was twelve and didn't understand side two. Now I think side two is the entire point — it's the first time pop music tried to be a novel and got away with it.",
  },
  {
    name: "Arlo Parks",
    role: "Singer · Songwriter",
    when: "Episode #647 · Aug 2022",
    quote: "Here Comes the Sun is the song I put on when I need to forgive myself for something. That's a lot to ask of three minutes.",
  },
  {
    name: "Andrew W.K.",
    role: "Musician · Producer",
    when: "Episode #311 · Apr 2020",
    quote: "Because is the one. Three voices, no irony, ninety seconds. People forget the Beatles could just do that whenever they felt like it.",
  },
  {
    name: "Black Pumas",
    role: "Band · Soul / Rock",
    when: "Episode #502 · Jan 2022",
    quote: "We learned how to sequence a record from this thing. The medley isn't a gimmick — it's the band proving an album can be one continuous thought.",
  },
];

function AlbumV1() {
  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="Albums" onNav={() => {}} />

      {/* ---------- HERO ---------- */}
      <div style={{
        padding: "80px var(--wimb-gutter) 96px",
        boxSizing: "border-box",
      }}>
        {/* Breadcrumb */}
        <div style={{
          display: "flex", gap: 8, alignItems: "center",
          fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",
          marginBottom: 56,
        }}>
          <a style={{ color: "var(--wimb-fg-2)" }}>Albums</a>
          <span>—</span>
          <span>The Beatles</span>
          <span>—</span>
          <span style={{ color: "var(--wimb-fg-0)" }}>Abbey Road</span>
        </div>

        <div style={{ display: "flex", gap: 80, alignItems: "flex-start" }}>
          {/* Vinyl-out-of-sleeve hero, the system signature */}
          <div style={{ position: "relative", width: 460, height: 460, flexShrink: 0 }}>
            <div style={{
              position: "absolute", left: 100, top: 0,
              width: 360, height: 360, borderRadius: "50%",
              background: "radial-gradient(circle, #0D0D0D 18%, #1C1C1C 19%, #1C1C1C 100%)",
              boxShadow: "inset 0 0 0 1px rgba(60,60,60,0.4)",
            }}>
              {[0.35, 0.5, 0.65, 0.8, 0.92].map((r, i) => (
                <div key={i} style={{
                  position: "absolute", inset: `${(1 - r) * 50}%`,
                  borderRadius: "50%", border: "1px solid rgba(60,60,60,0.35)",
                }} />
              ))}
              <div style={{
                position: "absolute", inset: "42%", borderRadius: "50%",
                background: "var(--wimb-fg-4)",
              }} />
            </div>
            <div style={{
              position: "absolute", left: 0, top: 0,
              width: 360, height: 360, borderRadius: 3,
              background: `url(${ALBUM_COVER_V1}) center / cover no-repeat`,
              boxShadow: "var(--wimb-shadow-vinyl)",
            }} />
          </div>

          {/* Heading block */}
          <div style={{ flex: 1, paddingTop: 8, display: "flex", flexDirection: "column", gap: 24, minWidth: 0 }}>
            <div style={{
              fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",
            }}>
              1969 · Apple Records · Rock · 47:23
            </div>
            <h1 style={{
              margin: 0, fontWeight: 400,
              fontSize: 96, lineHeight: "92px",
              letterSpacing: "-0.025em", color: "var(--wimb-fg-0)",
            }}>Abbey Road</h1>
            <div style={{
              fontSize: 32, lineHeight: "40px",
              letterSpacing: "-0.020em", color: "var(--wimb-fg-2)",
            }}>The Beatles</div>

            <p style={{
              margin: "16px 0 0", maxWidth: 540,
              fontSize: 16, lineHeight: "26px",
              letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
            }}>
              The Beatles' eleventh studio album, recorded in summer 1969 and released that September. Famous for its side-two medley and a cover photograph that, by accident, became the most-imitated album sleeve in pop history.
            </p>

            {/* Stat row */}
            <div style={{
              marginTop: 16,
              display: "grid", gridTemplateColumns: "repeat(4, max-content)",
              gap: 48,
              borderTop: "1px solid var(--wimb-line)",
              paddingTop: 24,
            }}>
              {[
                { k: "Picked",         v: "4×" },
                { k: "Rank",           v: "#27" },
                { k: "First picked",   v: "2014" },
                { k: "Most recent",    v: "2022" },
              ].map((s) => (
                <div key={s.k} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>{s.k}</div>
                  <div style={{ fontWeight: 700, fontSize: 22, color: "var(--wimb-fg-0)", letterSpacing: "0.040px" }}>{s.v}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <Button variant="primary">Listen on Spotify</Button>
              <Button arrow>Discogs page</Button>
              <Button>Apple Music</Button>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- TRACKLIST + TIMELINE ---------- */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "80px var(--wimb-gutter)",
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 96 }}>
          {/* Tracklist */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <Eyebrow>Tracklist</Eyebrow>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)" }}>
              17 tracks · 47:23 · Side A 1–6 · Side B 7–17
            </div>
            <ol style={{
              listStyle: "none", margin: "16px 0 0", padding: 0,
              display: "flex", flexDirection: "column", gap: 0,
            }}>
              {TRACKS_V1.map((t, i) => (
                <li key={t.n} style={{
                  display: "grid",
                  gridTemplateColumns: "32px 1fr auto",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom: i === TRACKS_V1.length - 1 ? "none" : "1px solid var(--wimb-line)",
                  color: "var(--wimb-fg-2)",
                  fontSize: 16, letterSpacing: "-0.010em",
                }}>
                  <span style={{ color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums" }}>{String(t.n).padStart(2, "0")}</span>
                  <span style={{ color: "var(--wimb-fg-0)" }}>{t.t}</span>
                  <span style={{ color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums" }}>{t.len}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Picked timeline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <Eyebrow>Picked over time</Eyebrow>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)" }}>
              4 picks across 8 years · most recent August 2022
            </div>
            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 32 }}>
              {PICKS_V1.map((p, i) => (
                <div key={p.name} style={{
                  display: "grid", gridTemplateColumns: "60px 1fr",
                  gap: 24,
                  position: "relative",
                }}>
                  <div style={{
                    fontWeight: 700, fontSize: 22, color: "var(--wimb-fg-1)",
                    letterSpacing: "0.040px", fontVariantNumeric: "tabular-nums",
                  }}>{p.when.match(/\d{4}/)[0]}</div>
                  <div style={{
                    paddingLeft: 24,
                    borderLeft: "1px solid var(--wimb-line)",
                    paddingBottom: i === PICKS_V1.length - 1 ? 0 : 0,
                    display: "flex", flexDirection: "column", gap: 8,
                  }}>
                    <div style={{ fontWeight: 700, fontSize: 16, color: "var(--wimb-fg-0)", letterSpacing: "-0.010em" }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em" }}>{p.when}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PULL QUOTES ---------- */}
      <section style={{
        padding: "96px var(--wimb-gutter)",
        boxSizing: "border-box",
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 56 }}>
          <Eyebrow>What pickers said</Eyebrow>
          <div style={{ fontSize: 16, color: "var(--wimb-fg-3)" }}>
            Pulled from the four episodes that include Abbey Road
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
          {PICKS_V1.map((p, i) => (
            <div key={p.name} style={{
              display: "grid",
              gridTemplateColumns: "200px 1fr",
              gap: 64,
              alignItems: "flex-start",
              paddingBottom: i === PICKS_V1.length - 1 ? 0 : 64,
              borderBottom: i === PICKS_V1.length - 1 ? "none" : "1px solid var(--wimb-line)",
            }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{
                  width: 120, height: 120, borderRadius: "50%",
                  backgroundImage: `url(${CURATOR_SM_V1})`,
                  backgroundSize: "cover", backgroundPosition: "center",
                }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <a style={{ fontWeight: 700, fontSize: 22, color: "var(--wimb-fg-0)", letterSpacing: "0.040px", cursor: "pointer" }}>{p.name}</a>
                  <div style={{ fontSize: 12, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>{p.role}</div>
                  <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em", marginTop: 4 }}>{p.when}</div>
                </div>
              </div>
              <blockquote style={{
                margin: 0, padding: 0,
                fontSize: 32, lineHeight: "44px",
                letterSpacing: "-0.020em", color: "var(--wimb-fg-1)",
                fontWeight: 400, textWrap: "pretty",
              }}>
                <span style={{ color: "var(--wimb-fg-4)", marginRight: 8 }}>"</span>
                {p.quote}
                <span style={{ color: "var(--wimb-fg-4)", marginLeft: 4 }}>"</span>
              </blockquote>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- IF YOU LIKED THIS ---------- */}
      <Section padTop={64} padBottom={120}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <Eyebrow>Picked alongside Abbey Road</Eyebrow>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)" }}>
            Records most often appearing in the same bag
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32, marginTop: 16 }}>
            <AlbumCard cover={ALBUM_COVER_V1} title="The Low End Theory" artist="A Tribe Called Quest" year={1991} picks={4} />
            <AlbumCard cover={ALBUM_COVER_V1} title="Pet Sounds" artist="The Beach Boys" year={1966} picks={7} />
            <AlbumCard cover={ALBUM_COVER_V1} title="Kind of Blue" artist="Miles Davis" year={1959} picks={8} />
            <AlbumCard cover={ALBUM_COVER_V1} title="Hounds of Love" artist="Kate Bush" year={1985} picks={6} />
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}

Object.assign(window, { AlbumV1 });
