/* eslint-disable */
/* ============================================================
   AboutPage — colophon / mission for the WIMB Archive.
   ------------------------------------------------------------
   Sections:
     1. Hero — the manifesto
     2. The show — what Amoeba's WIMB is
     3. The archive — what this project does + how
     4. By the numbers — the stats
     5. Colophon — credits, design, source, gratitude
     6. Continue
   ============================================================ */

const ALBUM_COVER_AP = "assets/images/album-abbey-road.png";

function AboutPage() {
  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="About" onNav={() => {}} />

      {/* ================== HERO ================== */}
      <div style={{ position: "relative", padding: "120px var(--wimb-gutter) 96px", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${ALBUM_COVER_AP})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(180px) saturate(0.35)",
          opacity: 0.22, transform: "scale(1.15)",
          zIndex: 0,
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(13,13,13,0.3) 0%, var(--wimb-bg-0) 100%)",
          zIndex: 1,
        }} />

        <div style={{ position: "relative", zIndex: 2, maxWidth: 900 }}>
          <div style={{
            fontSize: 12, color: "var(--wimb-fg-3)",
            letterSpacing: "-0.010em",
            marginBottom: 32,
          }}>About the archive</div>

          <h1 style={{
            margin: 0, fontWeight: 400,
            fontSize: 88, lineHeight: "80px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
          }}>The answers reveal more about taste than any algorithm.</h1>

          <p style={{
            margin: "40px 0 0", maxWidth: 700,
            fontSize: 22, lineHeight: "30px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>
            What's In My Bag has been running on Amoeba's YouTube channel since 2007. Almost 1,000 episodes of musicians, actors, filmmakers and athletes pulling records out of their shopping bags, on camera, in a record store in Hollywood.
            We logged every pick.
          </p>
        </div>
      </div>

      {/* ================== THE SHOW ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "flex-start" }}>
          <div>
            <Eyebrow>The show</Eyebrow>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 720 }}>
            <h2 style={{
              margin: 0, fontWeight: 400,
              fontSize: 40, lineHeight: "44px",
              letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
            }}>Amoeba Music · Hollywood, CA · since 2007.</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", letterSpacing: "-0.010em", color: "var(--wimb-fg-2)" }}>
              The premise is dumb in the best way: a person of some renown shops at the Amoeba Music store, then sits down with a Y-shaped microphone and walks the camera through what they bought. There's no editorial agenda, no segments, no music. Just the records, and why.
            </p>
            <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", letterSpacing: "-0.010em", color: "var(--wimb-fg-2)" }}>
              The episodes are short — usually under fifteen minutes — and the bag is usually small. Eight to fifteen records. The picks are unrehearsed; people forget what they grabbed; people change their minds on camera. It's the most honest record-store conversation on the internet.
            </p>
            <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", letterSpacing: "-0.010em", color: "var(--wimb-fg-2)" }}>
              The show is not ours. It belongs to Amoeba.
              {" "}
              <a style={{ color: "var(--wimb-fg-0)", textDecoration: "underline", textUnderlineOffset: "2px" }}>
                Watch it on YouTube →
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ================== THE ARCHIVE ================== */}
      <section style={{ padding: "96px var(--wimb-gutter)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "flex-start" }}>
          <div>
            <Eyebrow>The archive</Eyebrow>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 720 }}>
            <h2 style={{
              margin: 0, fontWeight: 400,
              fontSize: 40, lineHeight: "44px",
              letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
            }}>What this project is.</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", letterSpacing: "-0.010em", color: "var(--wimb-fg-2)" }}>
              An unofficial, fan-made index of every record ever picked on the show. The site cross-references the picks two ways: by record (every curator who picked it) and by curator (every record they brought). It also surfaces the canon — the records the most curators reach for — and the genres they cluster into.
            </p>
            <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", letterSpacing: "-0.010em", color: "var(--wimb-fg-2)" }}>
              The data is transcribed by hand. Episodes are watched, picks are typed in, artists and years are confirmed against Discogs. There's no automation — partly because the show isn't machine-readable, mostly because the work of watching is the point.
            </p>
            <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", letterSpacing: "-0.010em", color: "var(--wimb-fg-2)" }}>
              Audio previews on each album page are 30-second Apple Music samples and link back to the streaming platform. Cover art, where available, is sourced from Apple Music and Discogs. No commercial use — this is a fan archive, not a store.
            </p>
          </div>
        </div>
      </section>

      {/* ================== BY THE NUMBERS ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 16, marginBottom: 56,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 24,
        }}>
          <Eyebrow>By the numbers</Eyebrow>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>Current as of today</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
          {[
            { k: "Episodes logged",  v: "989",   sub: "Across 18 years of the show" },
            { k: "Records picked",   v: "3,500", sub: "Unique titles, cross-referenced" },
            { k: "Curators",         v: "575",   sub: "From 12 different professions" },
            { k: "Total picks",      v: "5,300+", sub: "One record per row in the database" },
          ].map((s) => (
            <div key={s.k} style={{
              display: "flex", flexDirection: "column", gap: 12,
              padding: "24px 0",
              borderTop: "1px solid var(--wimb-line)",
            }}>
              <div style={{
                fontSize: 11, color: "var(--wimb-fg-3)",
                letterSpacing: "-0.010em",
              }}>{s.k}</div>
              <div style={{
                fontWeight: 400, fontSize: 72, lineHeight: "72px",
                letterSpacing: "-0.025em", color: "var(--wimb-fg-0)",
                fontVariantNumeric: "tabular-nums",
              }}>{s.v}</div>
              <div style={{ fontSize: 14, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ================== COLOPHON ================== */}
      <section style={{ padding: "96px var(--wimb-gutter)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "flex-start" }}>
          <div>
            <Eyebrow>Colophon</Eyebrow>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 32, maxWidth: 720 }}>
            <div style={{
              display: "grid", gridTemplateColumns: "180px 1fr",
              rowGap: 16, columnGap: 32,
              fontSize: 14, lineHeight: "20px",
              letterSpacing: "-0.010em",
            }}>
              {[
                ["Show",         "What's In My Bag — Amoeba Music, since 2007"],
                ["Maintainers",  "Independent fan archive — not affiliated with Amoeba"],
                ["Data",         "Hand-transcribed from each episode; cross-referenced with Discogs"],
                ["Type",         "Suisse Int'l (body) · Suez One (wordmark)"],
                ["Audio",        "30-second Apple Music previews"],
                ["Cover art",    "Apple Music, Discogs — credited per record"],
                ["Source",       "github.com/wimb-archive (planned)"],
                ["Email",        "hello@wimb.sooon.live"],
              ].map(([k, v]) => (
                <React.Fragment key={k}>
                  <div style={{
                    color: "var(--wimb-fg-3)",
                    letterSpacing: "-0.010em", fontSize: 12,
                  }}>{k}</div>
                  <div style={{ color: "var(--wimb-fg-0)" }}>{v}</div>
                </React.Fragment>
              ))}
            </div>

            <div style={{
              borderTop: "1px solid var(--wimb-line)", paddingTop: 24,
              fontSize: 14, lineHeight: "22px",
              letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
              fontStyle: "italic",
            }}>
              "There's no curation here, no editorial agenda. Just people who love music, on camera, in a record store."
            </div>
          </div>
        </div>
      </section>

      {/* ================== CONTINUE ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 16, textAlign: "center",
        }}>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>Now go listen</div>
          <h2 style={{
            margin: 0, fontWeight: 400,
            fontSize: 56, lineHeight: "60px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
          }}>The archive doesn't sleep.</h2>
          <p style={{
            margin: "8px 0 0", maxWidth: 480,
            fontSize: 16, lineHeight: "24px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>It just keeps counting. New episodes get logged within a week of airing.</p>

          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <a href="Albums browse page.html" style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 24px",
              background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)",
              border: "none", borderRadius: 9999,
              fontFamily: "var(--wimb-font-sans)", fontSize: 14, fontWeight: 700,
              letterSpacing: "-0.010em", cursor: "pointer",
            }}>Browse 3,500 records →</a>
            <a href="Curators page.html" style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 44, padding: "0 20px",
              background: "transparent", color: "var(--wimb-fg-0)",
              border: "1px solid var(--wimb-line)", borderRadius: 9999,
              fontFamily: "var(--wimb-font-sans)", fontSize: 14,
              letterSpacing: "-0.010em", cursor: "pointer",
            }}>Meet 575 curators →</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

Object.assign(window, { AboutPage });
