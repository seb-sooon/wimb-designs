/* eslint-disable */
/* ============================================================
   ALBUM V3 — Cinematic / immersive
   ------------------------------------------------------------
   Hypothesis: pickers reach for records because they FEEL like
   something. Lean into that. Full-bleed cover blurred under
   the system's hero-gradient veil (the only transparency the
   system allows, used as intended), oversized vinyl/sleeve
   stack centered, title in display-scale. Picks become a
   horizontal carousel of curator portraits with quotes
   floating beneath. Tracklist as a tall, single-column
   index — like the back of a real sleeve. Single dramatic
   scroll, ends in the disclaimer.
   ============================================================ */

const ALBUM_COVER_V3 = "assets/images/album-abbey-road.png";
const CURATOR_SM_V3  = "assets/images/curator-portrait.png";

const PICKS_V3 = [
  {
    name: "Bill Hader",
    role: "Actor · Comedian & Writer",
    quote: "Side two is the entire point — pop music trying to be a novel and getting away with it.",
    ep: "Episode #214",
  },
  {
    name: "Arlo Parks",
    role: "Singer · Songwriter",
    quote: "Here Comes the Sun is the song I put on when I need to forgive myself.",
    ep: "Episode #647",
  },
  {
    name: "Andrew W.K.",
    role: "Musician · Producer",
    quote: "Three voices, no irony, ninety seconds. Just that whenever they felt like it.",
    ep: "Episode #311",
  },
  {
    name: "Black Pumas",
    role: "Band · Soul / Rock",
    quote: "The medley isn't a gimmick — it's the band proving an album can be one continuous thought.",
    ep: "Episode #502",
  },
];

function AlbumV3() {
  const [hoverVinyl, setHoverVinyl] = useState(false);

  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)", overflow: "hidden" }}>
      <Header active="Albums" onNav={() => {}} />

      {/* ---------- IMMERSIVE HERO ---------- */}
      <div style={{
        position: "relative",
        padding: "120px var(--wimb-gutter) 96px",
        boxSizing: "border-box",
        overflow: "hidden",
      }}>
        {/* Blurred cover backdrop */}
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${ALBUM_COVER_V3})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(80px) saturate(0.55)",
          opacity: 0.55,
          transform: "scale(1.15)",
          zIndex: 0,
        }} />
        {/* The system's signature 68% black wash dropping into bg-0 */}
        <div style={{
          position: "absolute", inset: 0,
          background: "var(--wimb-hero-gradient)",
          zIndex: 1,
        }} />
        {/* Faint vignette */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(13,13,13,0.6) 80%)",
          zIndex: 1,
        }} />

        <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 56 }}>

          {/* Eyebrow */}
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em",
          }}>Record · 1969 · Picked four times</div>

          {/* The vinyl + sleeve, centered + oversized */}
          <div
            onMouseEnter={() => setHoverVinyl(true)}
            onMouseLeave={() => setHoverVinyl(false)}
            style={{ position: "relative", width: 560, height: 560 }}
          >
            <div style={{
              position: "absolute", left: 0, top: 0,
              width: 560, height: 560, borderRadius: "50%",
              background: "radial-gradient(circle, #0D0D0D 18%, #1C1C1C 19%, #1C1C1C 100%)",
              boxShadow: "inset 0 0 0 1px rgba(60,60,60,0.5), 0 40px 80px rgba(0,0,0,0.6)",
              transform: hoverVinyl ? "translateX(180px) rotate(120deg)" : "translateX(0) rotate(0deg)",
              transition: "transform 600ms cubic-bezier(0.2, 0, 0.2, 1)",
            }}>
              {[0.35, 0.5, 0.65, 0.8, 0.92].map((r, i) => (
                <div key={i} style={{
                  position: "absolute", inset: `${(1 - r) * 50}%`,
                  borderRadius: "50%", border: "1px solid rgba(60,60,60,0.4)",
                }} />
              ))}
              <div style={{
                position: "absolute", inset: "42%", borderRadius: "50%",
                background: "var(--wimb-fg-4)",
              }} />
              <div style={{
                position: "absolute", inset: "47%", borderRadius: "50%",
                background: "var(--wimb-bg-0)",
              }} />
            </div>
            <div style={{
              position: "absolute", left: 0, top: 0,
              width: 560, height: 560, borderRadius: 3,
              background: `url(${ALBUM_COVER_V3}) center / cover no-repeat`,
              boxShadow: "var(--wimb-shadow-vinyl)",
            }} />
          </div>

          {/* Title block, centered */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, textAlign: "center" }}>
            <h1 style={{
              margin: 0, fontWeight: 400,
              fontSize: 128, lineHeight: "112px",
              letterSpacing: "-0.030em", color: "var(--wimb-fg-0)",
              textWrap: "balance",
            }}>Abbey Road</h1>
            <div style={{
              fontSize: 32, lineHeight: "40px",
              letterSpacing: "-0.020em", color: "var(--wimb-fg-2)",
            }}>The Beatles</div>
            <div style={{
              marginTop: 24,
              display: "flex", gap: 32,
              fontSize: 12, color: "var(--wimb-fg-3)",
              letterSpacing: "-0.010em",
            }}>
              <span>1969</span>
              <span>·</span>
              <span>Apple Records</span>
              <span>·</span>
              <span>47:23</span>
              <span>·</span>
              <span>Picked 4×</span>
            </div>
          </div>

          {/* Outbound buttons */}
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <Button variant="primary">Listen on Spotify</Button>
            <Button arrow>Apple Music</Button>
            <Button arrow>Discogs</Button>
          </div>

          {/* Hint */}
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
            marginTop: 16,
          }}>↓ hover the sleeve · scroll for picks</div>
        </div>
      </div>

      {/* ---------- THE QUOTE (one giant pull, no chrome) ---------- */}
      <section style={{
        padding: "160px var(--wimb-gutter) 160px",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        background: "var(--wimb-bg-0)",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
          }}>One of four pickers · Episode #647</div>
          <blockquote style={{
            margin: 0,
            fontSize: 64, lineHeight: "72px",
            letterSpacing: "-0.025em", color: "var(--wimb-fg-0)",
            fontWeight: 400, textWrap: "pretty",
          }}>
            <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
            Here Comes the Sun is the song I put on when I need to forgive myself for something. That's a lot to ask of three minutes.
            <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
          </blockquote>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{
              width: 56, height: 56, borderRadius: "50%",
              backgroundImage: `url(${CURATOR_SM_V3})`,
              backgroundSize: "cover", backgroundPosition: "center",
            }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 22, color: "var(--wimb-fg-1)", letterSpacing: "0.040px" }}>Arlo Parks</div>
              <div style={{ fontSize: 12, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>Singer · Songwriter — August 2022</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PICKERS — HORIZONTAL MARQUEE-STYLE ROW ---------- */}
      <section style={{ padding: "96px 0 96px" }}>
        <div style={{
          padding: "0 var(--wimb-gutter)",
          display: "flex", flexDirection: "column", gap: 12,
          marginBottom: 56,
        }}>
          <Eyebrow>Every pick of Abbey Road</Eyebrow>
          <div style={{ fontSize: 16, color: "var(--wimb-fg-3)" }}>Four episodes — 2014 to 2022 — in the order they aired.</div>
        </div>

        <div style={{
          padding: "0 var(--wimb-gutter)",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32,
        }}>
          {PICKS_V3.map((p, i) => (
            <div key={p.name} style={{
              display: "flex", flexDirection: "column", gap: 24,
              borderTop: "1px solid var(--wimb-line)",
              paddingTop: 24,
            }}>
              <div style={{
                fontSize: 12, color: "var(--wimb-fg-3)",
                letterSpacing: "-0.010em",
                fontVariantNumeric: "tabular-nums",
              }}>0{i + 1} / 04 · {p.ep}</div>
              <div style={{
                width: 200, height: 200, borderRadius: "50%",
                backgroundImage: `url(${CURATOR_SM_V3})`,
                backgroundSize: "cover", backgroundPosition: "center",
                transform: `rotate(${[-8, 6, -4, 10][i]}deg)`,
              }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <a style={{ fontWeight: 700, fontSize: 22, color: "var(--wimb-fg-0)", letterSpacing: "0.040px", cursor: "pointer" }}>{p.name}</a>
                <div style={{ fontSize: 12, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>{p.role}</div>
              </div>
              <p style={{
                margin: 0, fontSize: 16, lineHeight: "24px",
                letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
                textWrap: "pretty",
              }}>
                <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
                {p.quote}
                <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
              </p>
              <a style={{ fontSize: 12, color: "var(--wimb-fg-1)", letterSpacing: "-0.010em", cursor: "pointer", marginTop: "auto" }}>
                Watch on Youtube ↗
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- SLEEVE BACK — tracklist as physical object ---------- */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 96, alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>Sleeve · Back</div>
            <h2 style={{
              margin: 0, fontWeight: 400,
              fontSize: 56, lineHeight: "60px",
              letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
            }}>Seventeen tracks. Forty-seven minutes. One continuous side B.</h2>
            <p style={{
              margin: "8px 0 0", maxWidth: 460,
              fontSize: 16, lineHeight: "26px",
              letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
            }}>Recorded at EMI Studios, London between February and August 1969. Produced by George Martin. The last album the four of them made together — though Let It Be came out later.</p>
          </div>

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
              ["B5","Mean Mr. Mustard","1:06"],
              ["B6","Polythene Pam","1:12"],
              ["B7","She Came In Through the Bathroom Window","1:57"],
              ["B8","Golden Slumbers","1:31"],
              ["B9","Carry That Weight","1:36"],
              ["B10","The End","2:19"],
              ["B11","Her Majesty","0:23"],
            ].map((row, i, arr) => (
              <div key={row[0]} style={{
                display: "grid", gridTemplateColumns: "44px 1fr auto",
                alignItems: "baseline", padding: "12px 0",
                borderBottom: i === arr.length - 1 ? "none" : "1px solid var(--wimb-line)",
                fontSize: 16, letterSpacing: "-0.010em",
              }}>
                <span style={{ color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums", fontFamily: "var(--wimb-font-mono)", fontSize: 12 }}>{row[0]}</span>
                <span style={{ color: "var(--wimb-fg-0)" }}>{row[1]}</span>
                <span style={{ color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums" }}>{row[2]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

Object.assign(window, { AlbumV3 });
