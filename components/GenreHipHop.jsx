/* eslint-disable */
/* ============================================================
   GenreHipHop — what a single-genre browse page looks like.
   ------------------------------------------------------------
   Same design vocabulary as /albums, narrowed to one genre.
   Tells the *shape* of the genre's representation in the
   archive: the pinnacle, the pickers, the deep catalog, the
   eras, the adjacent rooms.
   ============================================================ */

const ALBUM_COVER_HH = "assets/images/album-abbey-road.png";
const CURATOR_SM_HH  = "assets/images/curator-portrait.png";

/* ============================================================
   Hip-hop dataset.
   ============================================================ */
const HIP_HOP = [
  { title: "Illmatic",                 artist: "Nas",                  year: 1994, picks: 7, era: "Golden age" },
  { title: "The Chronic",              artist: "Dr. Dre",              year: 1992, picks: 6, era: "Golden age" },
  { title: "Enter the 36 Chambers",    artist: "Wu-Tang Clan",         year: 1993, picks: 6, era: "Golden age" },
  { title: "To Pimp a Butterfly",      artist: "Kendrick Lamar",       year: 2015, picks: 5, era: "Contemporary" },
  { title: "Aquemini",                 artist: "Outkast",              year: 1998, picks: 5, era: "Golden age" },
  { title: "The Low End Theory",       artist: "A Tribe Called Quest", year: 1991, picks: 4, era: "Golden age" },
  { title: "Madvillainy",              artist: "Madvillain",           year: 2004, picks: 4, era: "Underground" },
  { title: "Donuts",                   artist: "J Dilla",              year: 2006, picks: 4, era: "Underground" },
  { title: "3 Feet High and Rising",   artist: "De La Soul",           year: 1989, picks: 3, era: "Golden age" },
  { title: "DAMN.",                    artist: "Kendrick Lamar",       year: 2017, picks: 3, era: "Contemporary" },
  { title: "Black on Both Sides",      artist: "Mos Def",              year: 1999, picks: 3, era: "Golden age" },
  { title: "Ready to Die",             artist: "The Notorious B.I.G.", year: 1994, picks: 3, era: "Golden age" },
  { title: "Mos Def & Talib Kweli are Black Star", artist: "Black Star", year: 1998, picks: 2, era: "Golden age" },
  { title: "Saturation",               artist: "BROCKHAMPTON",         year: 2017, picks: 2, era: "Contemporary" },
  { title: "Some Rap Songs",           artist: "Earl Sweatshirt",      year: 2018, picks: 2, era: "Contemporary" },
  { title: "Run the Jewels 2",         artist: "Run the Jewels",       year: 2014, picks: 2, era: "Contemporary" },
];

const HH_PICKERS = [
  { name: "Ali Shaheed Muhammad", role: "DJ · A Tribe Called Quest",       genrePicks: 6 },
  { name: "Anthony Valadez",      role: "DJ · KCRW",                       genrePicks: 5 },
  { name: "Atmosphere",           role: "Hip-hop · Producer & MC",         genrePicks: 4 },
  { name: "Bakar",                role: "Singer · Songwriter",             genrePicks: 3 },
  { name: "Bishop Briggs",        role: "Singer · Songwriter",             genrePicks: 3 },
  { name: "Bill Hader",           role: "Actor · Comedian & Writer",       genrePicks: 2 },
];

const HH_ERAS = [
  { label: "Old school",   sub: "1979–1986", years: "—",       count: 0, desc: "Before the archive — pre-dates the show's records." },
  { label: "Golden age",   sub: "1987–1999", years: "12 yrs",  count: 9, desc: "The boom-bap canon. Nas, Tribe, Wu-Tang, Outkast." },
  { label: "Underground",  sub: "2000–2009", years: "10 yrs",  count: 2, desc: "Beat-tape era. Dilla, Madvillain, the heads." },
  { label: "Contemporary", sub: "2010–now",  years: "16 yrs",  count: 5, desc: "Kendrick, Run the Jewels, BROCKHAMPTON, Earl." },
];

const HH_ADJACENT = [
  { name: "Soul",     sub: "Innervisions, What's Going On, Songs in the Key of Life",                 count: 12 },
  { name: "Trip-hop", sub: "Endtroducing....., Untrue, plus 14 more electronic-leaning picks",        count: 8  },
  { name: "Funk",     sub: "Maggot Brain, plus the catalog Hip-hop sampled from",                     count: 11 },
];

const ALBUM_COVER = ALBUM_COVER_HH;

/* ============================================================
   Small reused atoms
   ============================================================ */
function PillButton({ children, primary = false, href = "#", onClick }) {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 10,
    height: 44, padding: "0 22px",
    borderRadius: 9999, cursor: "pointer",
    fontFamily: "var(--wimb-font-sans)", fontSize: 14, fontWeight: 700,
    letterSpacing: "-0.010em",
    border: "1px solid var(--wimb-line)",
    transition: "border-color 160ms ease",
  };
  const styles = primary
    ? { ...base, background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)", borderColor: "var(--wimb-fg-0)" }
    : { ...base, background: "transparent", color: "var(--wimb-fg-0)" };
  return <a href={href} onClick={onClick} style={styles}>{children}</a>;
}

/* ============================================================
   The page
   ============================================================ */
function GenreHipHop() {
  const [sortBy, setSortBy] = useState("picks"); // picks | year-desc | year-asc
  const [open, setOpen] = useState(false);

  const sorted = useMemo(() => {
    const arr = [...HIP_HOP];
    if (sortBy === "picks")      arr.sort((a, b) => b.picks - a.picks);
    if (sortBy === "year-desc")  arr.sort((a, b) => b.year - a.year);
    if (sortBy === "year-asc")   arr.sort((a, b) => a.year - b.year);
    return arr;
  }, [sortBy]);

  const top3 = [...HIP_HOP].sort((a, b) => b.picks - a.picks).slice(0, 3);
  const totalPicks = HIP_HOP.reduce((s, r) => s + r.picks, 0);
  const yearsSpan = `${Math.min(...HIP_HOP.map(r => r.year))}–${Math.max(...HIP_HOP.map(r => r.year))}`;

  const visible = open ? sorted : sorted.slice(0, 8);

  return (
    <div style={{ background: "var(--wimb-bg-0)", fontFamily: "var(--wimb-font-sans)" }}>
      <Header active="Albums" onNav={() => {}} />

      {/* Sticky breadcrumb */}
      <div style={{
        position: "sticky", top: 64, zIndex: 9,
        background: "var(--wimb-bg-1)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "14px var(--wimb-gutter)",
        display: "flex", alignItems: "center", gap: 16,
        fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",
      }}>
        <a style={{ color: "var(--wimb-fg-2)" }} href="Albums browse page.html">← Albums</a>
        <span>·</span>
        <span>All genres</span>
        <span>·</span>
        <span style={{ color: "var(--wimb-fg-0)" }}>Hip-hop</span>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", gap: 16 }}>
          <a style={{ color: "var(--wimb-fg-3)" }}>← Hardcore</a>
          <a style={{ color: "var(--wimb-fg-3)" }}>Indie →</a>
        </div>
      </div>

      {/* ================== HERO ================== */}
      <div style={{ position: "relative", padding: "96px var(--wimb-gutter) 80px", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${ALBUM_COVER})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(180px) saturate(0.35) hue-rotate(20deg)",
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
          }}>Genre</div>

          <h1 style={{
            margin: 0, fontWeight: 400,
            fontSize: 144, lineHeight: "128px",
            letterSpacing: "-0.030em", color: "var(--wimb-fg-0)",
          }}>Hip-hop.</h1>

          <p style={{
            margin: "32px 0 0", maxWidth: 720,
            fontSize: 22, lineHeight: "30px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>
            {HIP_HOP.length} records reached for, on camera, at Amoeba. The golden age dominates — Tribe, Outkast, Wu-Tang — but Dilla, Madvillain, and Kendrick keep showing up in the bags too.
          </p>

          {/* Stats strip */}
          <div style={{
            marginTop: 56,
            display: "grid", gridTemplateColumns: "repeat(4, max-content)", gap: 64,
            borderTop: "1px solid var(--wimb-line)", paddingTop: 24,
          }}>
            {[
              { k: "Records",      v: HIP_HOP.length },
              { k: "Total picks",  v: totalPicks },
              { k: "Years spanned", v: yearsSpan },
              { k: "Top picker",   v: HH_PICKERS[0].name },
            ].map((s) => (
              <div key={s.k} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>{s.k}</div>
                <div style={{ fontWeight: 700, fontSize: 28, color: "var(--wimb-fg-0)", letterSpacing: "-0.015em" }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================== THE TOP ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 16,
          marginBottom: 56,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 24,
        }}>
          <Eyebrow>The pinnacle</Eyebrow>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>
            The three hip-hop records the most curators reach for
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48 }}>
          {top3.map((r, i) => (
            <a key={r.title} href="Album page with player.html" style={{
              display: "flex", flexDirection: "column", gap: 16,
              cursor: "pointer",
            }}>
              <div style={{
                fontSize: 11, color: "var(--wimb-fg-3)",
                letterSpacing: "-0.010em",
                fontVariantNumeric: "tabular-nums",
              }}>0{i + 1}</div>
              <div style={{
                width: "100%", aspectRatio: "1/1",
                background: `url(${ALBUM_COVER}) center / cover no-repeat`,
                borderRadius: 3,
                boxShadow: "var(--wimb-shadow-vinyl)",
              }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
                <div style={{ fontWeight: 700, fontSize: 28, lineHeight: "32px", letterSpacing: "-0.015em", color: "var(--wimb-fg-0)" }}>{r.title}</div>
                <div style={{ fontSize: 16, color: "var(--wimb-fg-2)" }}>{r.artist}</div>
                <div style={{
                  marginTop: 4,
                  fontSize: 12, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                }}>
                  {r.year} · {r.picks}× picked
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ================== PICKERS WHO REACH FOR THIS ================== */}
      <section style={{ padding: "96px var(--wimb-gutter)" }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: 24, marginBottom: 48,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 24,
        }}>
          <div>
            <Eyebrow>Picked by</Eyebrow>
            <div style={{ marginTop: 8, fontSize: 16, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>
              The curators most associated with hip-hop in the archive.
            </div>
          </div>
          <div style={{ flex: 1 }} />
          <a style={{ fontSize: 14, color: "var(--wimb-fg-1)", letterSpacing: "-0.010em", cursor: "pointer" }}>Browse all 575 curators →</a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 32 }}>
          {HH_PICKERS.map((p) => (
            <a key={p.name} href="#" onClick={(e) => e.preventDefault()}
               style={{ display: "flex", flexDirection: "column", gap: 12, cursor: "pointer" }}>
              <div style={{
                width: "100%", aspectRatio: "1/1", borderRadius: "50%",
                background: `url(${CURATOR_SM_HH}) center / cover no-repeat`,
              }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{
                  fontWeight: 700, fontSize: 16, lineHeight: "20px",
                  color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.role}</div>
                <div style={{
                  marginTop: 4,
                  fontSize: 11, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                  fontVariantNumeric: "tabular-nums",
                }}>{p.genrePicks} hip-hop picks</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ================== ALL RECORDS ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: 24, marginBottom: 48,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 24,
        }}>
          <div>
            <Eyebrow>All hip-hop records</Eyebrow>
            <div style={{ marginTop: 8, fontSize: 16, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>
              {HIP_HOP.length} records, sorted by {sortBy === "picks" ? "pick count" : (sortBy === "year-desc" ? "newest first" : "oldest first")}.
            </div>
          </div>
          <div style={{ flex: 1 }} />
          {/* Sort chips */}
          <div style={{ display: "flex", gap: 8 }}>
            {[
              { id: "picks",     label: "Most picked" },
              { id: "year-desc", label: "Newest" },
              { id: "year-asc",  label: "Oldest" },
            ].map((opt) => {
              const active = sortBy === opt.id;
              return (
                <button key={opt.id} onClick={() => setSortBy(opt.id)} style={{
                  height: 32, padding: "0 14px", borderRadius: 9999,
                  background: active ? "var(--wimb-fg-0)" : "transparent",
                  color: active ? "var(--wimb-bg-0)" : "var(--wimb-fg-1)",
                  border: active ? "none" : "1px solid var(--wimb-line)",
                  cursor: "pointer",
                  fontFamily: "var(--wimb-font-sans)", fontSize: 12,
                  letterSpacing: "-0.010em", fontWeight: 700,
                }}>{opt.label}</button>
              );
            })}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
          {visible.map((r) => (
            <a key={r.title} href="Album page with player.html" style={{ display: "block", cursor: "pointer" }}>
              <AlbumCard cover={ALBUM_COVER} title={r.title} artist={r.artist} year={r.year} picks={r.picks} />
            </a>
          ))}
        </div>

        <div style={{ marginTop: 32 }}>
          {!open && sorted.length > 8 && (
            <button onClick={() => setOpen(true)} style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              height: 40, padding: "0 20px",
              background: "transparent", border: "1px solid var(--wimb-line)",
              borderRadius: 6, color: "var(--wimb-fg-1)", cursor: "pointer",
              fontFamily: "var(--wimb-font-sans)", fontSize: 14,
            }}>
              Show all {HIP_HOP.length} records
              <span style={{ color: "var(--wimb-fg-3)" }}>+{HIP_HOP.length - 8} more</span>
              <span style={{ marginLeft: 4 }}>↓</span>
            </button>
          )}
          {open && (
            <button onClick={() => setOpen(false)} style={{
              background: "transparent", border: "none", padding: 0,
              color: "var(--wimb-fg-3)", cursor: "pointer",
              fontFamily: "var(--wimb-font-sans)", fontSize: 12,
            }}>↑ Collapse</button>
          )}
        </div>
      </section>

      {/* ================== BY ERA ================== */}
      <section style={{ padding: "96px var(--wimb-gutter)" }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: 24, marginBottom: 32,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 24,
        }}>
          <div>
            <Eyebrow>By era</Eyebrow>
            <div style={{ marginTop: 8, fontSize: 16, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>
              Hip-hop's lifetime, in four chapters.
            </div>
          </div>
        </div>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24,
        }}>
          {HH_ERAS.map((e) => {
            const muted = e.count === 0;
            return (
              <a key={e.label} href="#" onClick={(ev) => ev.preventDefault()}
                 style={{
                   display: "flex", flexDirection: "column", gap: 14,
                   padding: "24px 20px",
                   background: muted ? "transparent" : "var(--wimb-bg-2)",
                   border: "1px solid var(--wimb-line)",
                   borderRadius: 6,
                   cursor: muted ? "default" : "pointer",
                   opacity: muted ? 0.45 : 1,
                   transition: "border-color 160ms ease, transform 160ms ease",
                 }}
                 onMouseEnter={(ev) => {
                   if (!muted) {
                     ev.currentTarget.style.borderColor = "var(--wimb-line-strong)";
                     ev.currentTarget.style.transform = "translateY(-2px)";
                   }
                 }}
                 onMouseLeave={(ev) => {
                   ev.currentTarget.style.borderColor = "var(--wimb-line)";
                   ev.currentTarget.style.transform = "translateY(0)";
                 }}
              >
                <div style={{
                  fontSize: 11, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                  fontVariantNumeric: "tabular-nums",
                }}>{e.sub}</div>
                <div style={{
                  fontWeight: 700, fontSize: 32, lineHeight: "36px",
                  letterSpacing: "-0.015em", color: "var(--wimb-fg-0)",
                }}>{e.label}</div>
                <div style={{ fontSize: 12, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em", lineHeight: "18px" }}>
                  {e.desc}
                </div>
                <div style={{
                  marginTop: "auto", paddingTop: 12,
                  fontSize: 11, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                  fontVariantNumeric: "tabular-nums",
                  borderTop: "1px solid var(--wimb-line)",
                }}>
                  {e.count === 0 ? "Not in archive" : `${e.count} records`}
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* ================== ADJACENT GENRES ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: 24, marginBottom: 48,
          borderBottom: "1px solid var(--wimb-line)", paddingBottom: 24,
        }}>
          <div>
            <Eyebrow>Adjacent rooms</Eyebrow>
            <div style={{ marginTop: 8, fontSize: 16, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>
              Genres that hip-hop pickers also reach for.
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {HH_ADJACENT.map((g) => (
            <a key={g.name} href="#" onClick={(e) => e.preventDefault()}
               style={{
                 display: "flex", flexDirection: "column", gap: 16,
                 padding: 28,
                 background: "var(--wimb-bg-2)",
                 border: "1px solid var(--wimb-line)",
                 borderRadius: 6, cursor: "pointer",
                 transition: "border-color 200ms ease",
               }}
               onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--wimb-line-strong)"}
               onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--wimb-line)"}
            >
              <div style={{
                fontWeight: 400, fontSize: 40, lineHeight: "44px",
                letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
              }}>{g.name}</div>
              <div style={{ fontSize: 13, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em", lineHeight: "18px" }}>
                {g.sub}
              </div>
              <div style={{
                marginTop: "auto",
                fontSize: 11, color: "var(--wimb-fg-3)",
                letterSpacing: "-0.010em",
                fontVariantNumeric: "tabular-nums",
              }}>{g.count} records →</div>
            </a>
          ))}
        </div>
      </section>

      {/* ================== CONTINUE IN THE ARCHIVE ================== */}
      <section style={{
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 16, textAlign: "center",
        }}>
          <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>
            Continue in the archive
          </div>
          <h2 style={{
            margin: 0, fontWeight: 400,
            fontSize: 56, lineHeight: "60px",
            letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
          }}>Twelve more genres behind that door.</h2>
          <p style={{
            margin: "8px 0 0", maxWidth: 480,
            fontSize: 16, lineHeight: "24px",
            letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
          }}>
            Walk the canon, browse another genre, or find a curator whose taste maps to yours.
          </p>

          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <PillButton primary href="Albums browse page.html">All 13 genres →</PillButton>
          <PillButton href="#">Browse 575 curators →</PillButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

Object.assign(window, { GenreHipHop });
