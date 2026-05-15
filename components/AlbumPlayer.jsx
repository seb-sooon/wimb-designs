/* eslint-disable */
/* ============================================================
   ALBUM — COMPOSITE / PLAYER
   ------------------------------------------------------------
   Combines the strongest moments from V1 + V2 into a single
   scenic page with a working audio player:

     · Vinyl-out-of-sleeve hero (V1)             — top
     · Big "play album" affordance + Apple Music — top
     · Tracklist with per-track play buttons     — left col
     · Data sheet (V2)                           — right rail
     · "What they said" picks ledger (V2)        — mid section
     · Picked over time timeline (V1)            — bottom
     · Sticky now-playing bar                    — slides in

   Audio: each track row carries a `preview` URL. Apple Music
   30s previews are direct .m4a; drop them into the TRACKS
   array as `preview`. The player handles HTMLAudioElement +
   a visual fallback timer so the demo reads even if a URL
   isn't reachable.
   ============================================================ */

const { useRef } = React;

const ALBUM_COVER_PL = "assets/images/album-abbey-road.png";
const CURATOR_SM_PL  = "assets/images/curator-portrait.png";
const YT_THUMB_PL    = "assets/images/youtube-thumbnail.jpg";

/* ------------------------------------------------------------
   Track list — drop `preview` URLs (Apple Music m4a) below.
   Falls back to a visual-only timer if missing/unreachable.
   ------------------------------------------------------------ */
const TRACKS_PL = [
  { n: "A1",  title: "Come Together",                              durSec: 259, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c1/9a/be/c19abef9-cca4-ffaa-bc87-ed5f46ec2e59/mzaf_12195798000058662622.plus.aac.p.m4a" },
  { n: "A2",  title: "Something",                                  durSec: 183, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0b/eb/c7/0bebc786-ee77-1b34-c3ab-351bbc0161bf/mzaf_633621075749521340.plus.aac.p.m4a" },
  { n: "A3",  title: "Maxwell's Silver Hammer",                    durSec: 207, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f4/d5/a8/f4d5a822-f51a-1561-8c91-1dc2fac6b6fc/mzaf_13596704293427063039.plus.aac.p.m4a" },
  { n: "A4",  title: "Oh! Darling",                                durSec: 206, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5d/bd/b3/5dbdb38b-ddc4-7e06-5fea-f4cda6449fd9/mzaf_12003565434813418528.plus.aac.p.m4a" },
  { n: "A5",  title: "Octopus's Garden",                           durSec: 171, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/3b/95/223b953e-0267-96d6-225c-237ffeb71381/mzaf_4438549649281267828.plus.aac.p.m4a" },
  { n: "A6",  title: "I Want You (She's So Heavy)",                durSec: 467, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/51/ef/ed/51efedc7-ec8d-5ec9-a9ac-80b429ceafbf/mzaf_13014855719994834950.plus.aac.p.m4a" },
  { n: "B1",  title: "Here Comes the Sun",                         durSec: 185, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e7/bf/a0/e7bfa041-6e35-be4e-276e-df489781b5d4/mzaf_1668350712755343495.plus.aac.p.m4a" },
  { n: "B2",  title: "Because",                                    durSec: 165, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ce/49/f0/ce49f008-a0a6-ad3a-a2a8-2b42ba4908bc/mzaf_12111888870114209132.plus.aac.p.m4a" },
  { n: "B3",  title: "You Never Give Me Your Money",               durSec: 242, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/01/c6/79/01c679be-24ad-979e-7e5e-cfbd11d000cf/mzaf_771927316014381831.plus.aac.p.m4a" },
  { n: "B4",  title: "Sun King",                                   durSec: 146, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f8/70/3d/f8703d79-4d37-9c46-04d9-472cc139e7c7/mzaf_14981670805799726783.plus.aac.p.m4a" },
  { n: "B5",  title: "Mean Mr. Mustard",                           durSec:  66, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7c/26/44/7c26443c-4c59-432a-235c-d15cbfe1adb0/mzaf_6938351858936954445.plus.aac.p.m4a" },
  { n: "B6",  title: "Polythene Pam",                              durSec:  72, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8d/02/2f/8d022f67-f28e-4b15-40cc-bbef4d4c190d/mzaf_1278766409705273441.plus.aac.p.m4a" },
  { n: "B7",  title: "She Came in Through the Bathroom Window",    durSec: 117, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6f/4b/4a/6f4b4a52-3a41-6277-ba89-61d5e3c1d596/mzaf_7271648021499018653.plus.aac.p.m4a" },
  { n: "B8",  title: "Golden Slumbers",                            durSec:  91, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/05/79/2c/05792c18-31d8-a22b-708a-d0b9e44d887f/mzaf_2599971804369866402.plus.aac.p.m4a" },
  { n: "B9",  title: "Carry That Weight",                          durSec:  96, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e3/f0/e9/e3f0e98e-c2f7-8ffd-e3f5-490f01341d8c/mzaf_4029736212338238267.plus.aac.p.m4a" },
  { n: "B10", title: "The End",                                    durSec: 139, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/dd/d9/b6ddd9e0-eddc-fe00-5544-260a2a97812b/mzaf_17418849607681512496.plus.aac.p.m4a" },
  { n: "B11", title: "Her Majesty",                                durSec:  23, preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c1/d5/d5/c1d5d5a8-9b22-e636-13c8-6a8922c20356/mzaf_4676772240042582424.plus.aac.p.m4a" },
];

const META_PL = [
  ["Released",     "26 September 1969"],
  ["Recorded",     "Feb – Aug 1969, EMI Studios"],
  ["Label",        "Apple Records · PCS 7088"],
  ["Producer",     "George Martin"],
  ["Format",       "LP, gatefold, 33⅓ rpm"],
  ["Length",       "47:23"],
  ["Genre",        "Rock · Pop"],
  ["Personnel",    "Lennon, McCartney, Harrison, Starr"],
];

const PICKS_PL = [
  {
    name: "Bill Hader", role: "Actor · Comedian & Writer",
    ep: "#214", date: "Feb 12, 2019", year: 2019,
    timestamp: "07:42", track: "Because",
    quote: "I bought this when I was twelve and didn't understand side two. Now I think side two is the entire point — it's the first time pop music tried to be a novel and got away with it.",
  },
  {
    name: "Andrew W.K.", role: "Musician · Producer",
    ep: "#311", date: "Apr 21, 2020", year: 2020,
    timestamp: "04:55", track: "Because",
    quote: "Because is the one. Three voices, no irony, ninety seconds. People forget the Beatles could just do that whenever they felt like it.",
  },
  {
    name: "Black Pumas", role: "Band · Soul / Rock",
    ep: "#502", date: "Jan 18, 2022", year: 2022,
    timestamp: "09:11", track: "The medley",
    quote: "We learned how to sequence a record from this thing. The medley isn't a gimmick — it's the band proving an album can be one continuous thought.",
  },
  {
    name: "Arlo Parks", role: "Singer · Songwriter",
    ep: "#647", date: "Aug 03, 2022", year: 2022,
    timestamp: "12:18", track: "Here Comes the Sun",
    quote: "Here Comes the Sun is the song I put on when I need to forgive myself for something. That's a lot to ask of three minutes.",
  },
];

/* Bill Hader's 7 picks alongside Abbey Road in Episode #214.
   Source: production /album/654 page. */
const HADER_BAG_PL = [
  { title: "Over-Nite Sensation",                  artist: "Frank Zappa & The Mothers",         year: 1973, picks: 1 },
  { title: "3 Feet High and Rising",               artist: "De La Soul",                        year: 1989, picks: 3 },
  { title: "Live",                                 artist: "Bad Brains",                        year: 1988, picks: 1 },
  { title: "What Makes a Man Start Fires?",        artist: "Minutemen",                         year: 1983, picks: 2 },
  { title: "Jazz Messengers with Thelonious Monk", artist: "Art Blakey & The Jazz Messengers",  year: 1958, picks: 2 },
  { title: ">>>>",                                 artist: "Beak>",                             year: 2024, picks: 1 },
  { title: "SORCS 80",                             artist: "Thee Oh Sees",                      year: 2024, picks: 1 },
];

/* Records most often picked in the same bag as Abbey Road, drawn from the canon. */
const ALONGSIDE_PL = [
  { title: "Pet Sounds",          artist: "The Beach Boys",       year: 1966, picks: 7 },
  { title: "Kind of Blue",        artist: "Miles Davis",          year: 1959, picks: 8 },
  { title: "The Low End Theory",  artist: "A Tribe Called Quest", year: 1991, picks: 4 },
  { title: "Hounds of Love",      artist: "Kate Bush",            year: 1985, picks: 6 },
];

const fmt = (s) => {
  s = Math.max(0, Math.floor(s));
  const m = Math.floor(s / 60), r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
};

/* ============================================================
   Player state hook — wraps an HTMLAudioElement with a visual
   fallback so the UI animates whether or not the URL loads.
   ============================================================ */
function useAlbumPlayer() {
  const [idx, setIdx]       = useState(-1);     // current track index, -1 = none
  const [playing, setPlay]  = useState(false);
  const [t, setT]           = useState(0);      // elapsed sec within track
  const audioRef            = useRef(null);
  const tickRef             = useRef(null);

  // Lazy-create the audio element once.
  useEffect(() => {
    const a = new Audio();
    a.preload = "none";
    audioRef.current = a;
    const onTime = () => setT(a.currentTime);
    const onEnd  = () => next();
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("ended", onEnd);
    return () => {
      a.pause();
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("ended", onEnd);
    };
  // eslint-disable-next-line
  }, []);

  // Visual fallback tick (covers the case where preview is empty or fails).
  useEffect(() => {
    if (!playing) { clearInterval(tickRef.current); return; }
    tickRef.current = setInterval(() => {
      const a = audioRef.current;
      // If real audio is advancing, the timeupdate listener already drives t.
      if (a && !a.paused && a.currentTime > 0) return;
      setT((prev) => {
        const cap = idx >= 0 ? Math.min(30, TRACKS_PL[idx].durSec) : 30; // demo: cap fallback at 30s
        const nx = prev + 0.25;
        if (nx >= cap) { next(); return 0; }
        return nx;
      });
    }, 250);
    return () => clearInterval(tickRef.current);
  // eslint-disable-next-line
  }, [playing, idx]);

  function play(i) {
    const a = audioRef.current;
    if (!a) return;
    if (i !== idx) {
      a.pause();
      setT(0);
      const url = TRACKS_PL[i]?.preview || "";
      if (url) {
        a.src = url;
        a.play().catch(() => { /* swallow — fallback timer handles UI */ });
      } else {
        // No URL — just animate
        try { a.removeAttribute("src"); a.load(); } catch {}
      }
      setIdx(i);
      setPlay(true);
    } else {
      if (playing) { a.pause(); setPlay(false); }
      else { a.play().catch(() => {}); setPlay(true); }
    }
  }
  function pause() {
    audioRef.current?.pause();
    setPlay(false);
  }
  function next() {
    setIdx((i) => {
      const nx = (i + 1) % TRACKS_PL.length;
      setTimeout(() => play(nx), 0);
      return i;
    });
  }
  function prev() {
    setIdx((i) => {
      const nx = (i - 1 + TRACKS_PL.length) % TRACKS_PL.length;
      setTimeout(() => play(nx), 0);
      return i;
    });
  }
  function seek(sec) {
    setT(sec);
    const a = audioRef.current;
    if (a && a.src) { try { a.currentTime = sec; } catch {} }
  }

  return { idx, playing, t, play, pause, next, prev, seek };
}

/* ============================================================
   Per-track play icon (transient — appears on row hover or
   when row is the active track)
   ============================================================ */
function TrackPlayIcon({ active, playing, hover }) {
  // Show: pause if active+playing, play if active+paused, play on hover, else track number
  if (active && playing) {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="var(--wimb-fg-0)">
        <rect x="2" y="1" width="3.5" height="12" />
        <rect x="8.5" y="1" width="3.5" height="12" />
      </svg>
    );
  }
  if (active || hover) {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="var(--wimb-fg-0)">
        <path d="M2 1 L13 7 L2 13 Z" />
      </svg>
    );
  }
  return null;
}

/* ============================================================
   Now-playing bar — sticky bottom, slides in when idx >= 0
   ============================================================ */
function NowPlayingBar({ player }) {
  const { idx, playing, t, play, pause, next, prev, seek } = player;
  const active = idx >= 0 ? TRACKS_PL[idx] : null;
  const dur = active ? Math.min(30, active.durSec) : 30; // 30s preview cap
  const pct = active ? (t / dur) * 100 : 0;

  return (
    <div style={{
      position: "fixed", left: 0, right: 0, bottom: 0,
      background: "var(--wimb-bg-1)",
      borderTop: "1px solid var(--wimb-line)",
      padding: "12px var(--wimb-gutter)",
      display: "flex", alignItems: "center", gap: 24,
      transform: active ? "translateY(0)" : "translateY(120%)",
      transition: "transform 280ms cubic-bezier(0.2,0,0.2,1)",
      zIndex: 50,
      boxSizing: "border-box",
    }}>
      {/* Album thumb */}
      <div style={{
        width: 48, height: 48, borderRadius: 3,
        background: `url(${ALBUM_COVER_PL}) center / cover no-repeat`,
        flexShrink: 0,
      }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 200 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: "var(--wimb-fg-0)", letterSpacing: "-0.010em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {active ? active.title : ""}
        </div>
        <div style={{ fontSize: 12, color: "var(--wimb-fg-2)", letterSpacing: "-0.010em" }}>
          The Beatles · Abbey Road
        </div>
      </div>

      {/* Transport */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginLeft: 16 }}>
        <button onClick={prev} style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "transparent", border: "1px solid var(--wimb-line)",
          color: "var(--wimb-fg-1)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M0 0h2v10H0zm10 0L3 5l7 5z"/></svg>
        </button>
        <button onClick={() => play(idx)} style={{
          width: 40, height: 40, borderRadius: "50%",
          background: "var(--wimb-fg-0)", border: "none",
          color: "var(--wimb-bg-0)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {playing
            ? <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><rect x="1" y="0" width="3" height="12"/><rect x="8" y="0" width="3" height="12"/></svg>
            : <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M1 0 L11 6 L1 12 Z" /></svg>}
        </button>
        <button onClick={next} style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "transparent", border: "1px solid var(--wimb-line)",
          color: "var(--wimb-fg-1)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M0 0l7 5-7 5zm8 0h2v10H8z"/></svg>
        </button>
      </div>

      {/* Scrubber */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
        <div style={{ fontSize: 11, color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums", minWidth: 32 }}>{fmt(t)}</div>
        <div
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - r.left) / r.width;
            seek(ratio * dur);
          }}
          style={{
            flex: 1, height: 4, background: "var(--wimb-bg-2)",
            borderRadius: 2, cursor: "pointer", position: "relative",
            overflow: "hidden",
          }}>
          <div style={{
            position: "absolute", inset: 0, width: `${pct}%`,
            background: "var(--wimb-fg-0)",
          }} />
        </div>
        <div style={{ fontSize: 11, color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums", minWidth: 32, textAlign: "right" }}>
          {fmt(dur)}
        </div>
      </div>

      {/* Right-side meta */}
      <div style={{ fontSize: 11, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em", marginLeft: 12 }}>
        Apple Music · 30s preview
      </div>
    </div>
  );
}

/* ============================================================
   The page
   ============================================================ */
function AlbumPlayer() {
  const player = useAlbumPlayer();
  const { idx, playing, play, t } = player;
  const [hoverRow, setHoverRow] = useState(-1);
  const [scrolled, setScrolled] = useState(false);
  const [tracksOpen, setTracksOpen] = useState(false);

  // Sticky-breadcrumb shrink-on-scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-expand tracklist the first time the user plays anything
  useEffect(() => { if (idx >= 0) setTracksOpen(true); }, [idx]);

  /* Hero "play album" → starts at track 0 */
  const playAlbum = () => play(idx >= 0 ? idx : 0);
  const playPaused = idx < 0 || !playing;
  const activeTitle = idx >= 0 ? TRACKS_PL[idx].title : null;

  return (
    <div style={{
      background: "var(--wimb-bg-0)",
      fontFamily: "var(--wimb-font-sans)",
      paddingBottom: idx >= 0 ? 96 : 0, // make room for sticky bar
      transition: "padding-bottom 280ms",
    }}>
      <Header active="Albums" onNav={() => {}} />

      {/* ============== STICKY BREADCRUMB =============== */}
      <div style={{
        position: "sticky", top: 64, zIndex: 9,
        background: "var(--wimb-bg-1)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: scrolled ? "6px var(--wimb-gutter)" : "14px var(--wimb-gutter)",
        transition: "padding 220ms cubic-bezier(0.2,0,0.2,1)",
        display: "flex", alignItems: "center", gap: 16,
        fontSize: scrolled ? 11 : 12,
        color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",
        boxSizing: "border-box",
      }}>
        <a style={{ color: "var(--wimb-fg-2)" }}>← Albums</a>
        <span>·</span>
        <span>The Beatles</span>
        <span>·</span>
        <span style={{ color: "var(--wimb-fg-0)", fontWeight: scrolled ? 700 : 400 }}>Abbey Road</span>
        {scrolled && activeTitle && (
          <>
            <span>·</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Equalizer />
              <span style={{ color: "var(--wimb-fg-1)" }}>{activeTitle}</span>
            </span>
          </>
        )}
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", gap: 16 }}>
          <a style={{ color: "var(--wimb-fg-3)" }}>← Previous (Aja)</a>
          <a style={{ color: "var(--wimb-fg-3)" }}>Next (OK Computer) →</a>
        </div>
      </div>

      {/* ================== HERO ================== */}
      <div style={{ position: "relative", padding: "80px var(--wimb-gutter) 96px", overflow: "hidden" }}>
        {/* Soft blurred backdrop of the cover, kept faint */}
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${ALBUM_COVER_PL})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(120px) saturate(0.5)",
          opacity: 0.35, transform: "scale(1.15)",
          zIndex: 0,
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(rgba(13,13,13,0.5) 0%, var(--wimb-bg-0) 100%)",
          zIndex: 1,
        }} />

        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{ display: "flex", gap: 80, alignItems: "flex-start" }}>
            {/* ---- Sleeve + vinyl (vinyl slides out when playing) ---- */}
            <div style={{ display: "flex", flexDirection: "column", gap: 32, flexShrink: 0, alignItems: "center" }}>
              {/* Sleeve — no vinyl behind, no slide-out */}
              <div style={{
                width: 360, height: 360, borderRadius: 3,
                background: `url(${ALBUM_COVER_PL}) center / cover no-repeat`,
                boxShadow: "var(--wimb-shadow-vinyl)",
              }} />

              {/* Single circular play button */}
              <button
                onClick={playAlbum}
                aria-label={playPaused ? "Play album" : "Pause album"}
                style={{
                  width: 80, height: 80, borderRadius: "50%",
                  background: "var(--wimb-fg-0)", border: "none",
                  color: "var(--wimb-bg-0)", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 12px 32px rgba(0,0,0,0.4)",
                  transition: "transform 160ms cubic-bezier(0.2,0,0.2,1)",
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.06)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1.0)"}
              >
                {playPaused
                  ? <svg width="26" height="26" viewBox="0 0 26 26" fill="currentColor"><path d="M5 2 L23 13 L5 24 Z" /></svg>
                  : <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor"><rect x="3" y="1" width="5" height="20"/><rect x="14" y="1" width="5" height="20"/></svg>}
              </button>
            </div>

            {/* ---- Title + meta ---- */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, minWidth: 0, paddingTop: 8 }}>
              <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>
                1969 · 17 tracks · 47:23 · Picked four times
              </div>
              <h1 style={{
                margin: 0, fontWeight: 400,
                fontSize: 104, lineHeight: "96px",
                letterSpacing: "-0.025em", color: "var(--wimb-fg-0)",
              }}>Abbey Road</h1>
              <div style={{
                fontSize: 32, lineHeight: "40px",
                letterSpacing: "-0.020em", color: "var(--wimb-fg-2)",
              }}>The Beatles</div>
              <p style={{
                margin: "8px 0 0", maxWidth: 520,
                fontSize: 16, lineHeight: "26px",
                letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
              }}>
                The Beatles' eleventh studio album, recorded in summer 1969. Famous for its side-two medley and a cover photograph that, by accident, became the most-imitated album sleeve in pop history.
              </p>

              <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 16 }}>
                <Button arrow>Open in Apple Music</Button>
                <Button arrow>Spotify</Button>
                <Button arrow>Discogs</Button>
              </div>

              <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em", marginTop: 4 }}>
                Plays the first 30 seconds of each track — Apple Music previews.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================== TRACKLIST + DATA SHEET ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 80, alignItems: "flex-start" }}>

          {/* --- TRACKLIST --- */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24, minWidth: 0 }}>
            <Eyebrow>Tracklist · 17 tracks · 47:23</Eyebrow>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)" }}>Side A 1–6 · Side B 7–17 · click any track to preview</div>

            <div style={{
              marginTop: 16,
              borderTop: "1px solid var(--wimb-line)",
            }}>
              {TRACKS_PL.map((tr, i) => {
                const active = idx === i;
                const isPlaying = active && playing;
                const hover = hoverRow === i;
                if (!tracksOpen && i >= 5 && !active) return null;
                const dur = Math.min(30, tr.durSec); // preview duration
                const pct = active ? (t / dur) * 100 : 0;
                return (
                  <div
                    key={tr.n}
                    onClick={() => play(i)}
                    onMouseEnter={() => setHoverRow(i)}
                    onMouseLeave={() => setHoverRow(-1)}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "44px 1fr 80px 60px",
                      alignItems: "center",
                      gap: 16,
                      padding: "16px 12px",
                      borderBottom: "1px solid var(--wimb-line)",
                      cursor: "pointer",
                      background: hover || active ? "var(--wimb-bg-2)" : "transparent",
                      transition: "background 120ms ease",
                      position: "relative",
                      marginLeft: -12, marginRight: -12,
                      borderRadius: 3,
                    }}
                  >
                    {/* Number / play icon */}
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: active ? "var(--wimb-fg-0)" : "transparent",
                      border: active ? "none" : "1px solid var(--wimb-line)",
                      color: active ? "var(--wimb-bg-0)" : "var(--wimb-fg-2)",
                      fontSize: 11, fontFamily: "var(--wimb-font-mono)",
                      fontVariantNumeric: "tabular-nums",
                    }}>
                      {hover || active
                        ? <TrackPlayIcon active={active} playing={isPlaying} hover={hover && !active} />
                        : tr.n}
                    </div>

                    {/* Title */}
                    <div style={{
                      fontSize: 16, letterSpacing: "-0.010em",
                      color: active ? "var(--wimb-fg-0)" : "var(--wimb-fg-1)",
                      fontWeight: active ? 700 : 400,
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                    }}>{tr.title}</div>

                    {/* Preview meter / waveform proxy */}
                    <div style={{ display: "flex", alignItems: "center", gap: 2, height: 16, justifyContent: "flex-end" }}>
                      {isPlaying
                        ? <Equalizer />
                        : (
                          <div style={{ width: 60, height: 2, background: "var(--wimb-bg-0)", borderRadius: 1, overflow: "hidden" }}>
                            <div style={{
                              width: `${pct}%`, height: "100%",
                              background: "var(--wimb-fg-2)",
                            }} />
                          </div>
                        )}
                    </div>

                    {/* Duration */}
                    <div style={{
                      fontSize: 12, color: "var(--wimb-fg-3)",
                      fontVariantNumeric: "tabular-nums", textAlign: "right",
                    }}>{fmt(tr.durSec)}</div>
                  </div>
                );
              })}
            </div>

            {!tracksOpen && (
              <button
                onClick={() => setTracksOpen(true)}
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex", alignItems: "center", gap: 10,
                  height: 36, padding: "0 16px",
                  background: "transparent",
                  border: "1px solid var(--wimb-line)",
                  borderRadius: 6,
                  color: "var(--wimb-fg-1)", cursor: "pointer",
                  fontFamily: "var(--wimb-font-sans)", fontSize: 14,
                  letterSpacing: "-0.010em",
                }}
              >
                Show all 17 tracks
                <span style={{ color: "var(--wimb-fg-3)" }}>+12 more</span>
                <span style={{ marginLeft: 4 }}>↓</span>
              </button>
            )}
            {tracksOpen && (
              <button
                onClick={() => setTracksOpen(false)}
                style={{
                  alignSelf: "flex-start",
                  background: "transparent", border: "none",
                  padding: 0, marginTop: 8,
                  color: "var(--wimb-fg-3)", cursor: "pointer",
                  fontFamily: "var(--wimb-font-sans)", fontSize: 12,
                  letterSpacing: "-0.010em",
                }}
              >↑ Collapse</button>
            )}
          </div>

          {/* --- DATA SHEET (right rail) --- */}
          <aside style={{ display: "flex", flexDirection: "column", gap: 24, position: "sticky", top: 88 }}>
            <Eyebrow>Release info</Eyebrow>
            <div style={{ borderTop: "1px solid var(--wimb-line)", display: "flex", flexDirection: "column" }}>
              {META_PL.map(([k, v]) => (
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

            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
              <Button arrow style={{ width: "100%", justifyContent: "center" }}>Discogs · PCS 7088</Button>
              <Button arrow style={{ width: "100%", justifyContent: "center" }}>Wikipedia</Button>
            </div>
          </aside>
        </div>
      </section>

      {/* ================== WHAT THEY SAID (picks ledger) ================== */}
      <section style={{
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 48 }}>
          <Eyebrow>What they said · 4 pickers</Eyebrow>
          <div style={{ fontSize: 16, color: "var(--wimb-fg-3)" }}>
            Each entry links to the exact moment in the episode where they pulled it out of the bag.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* Column headers */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "80px 240px 1fr 140px",
            gap: 32,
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

          {PICKS_PL.map((p) => (
            <div key={p.ep} style={{
              display: "grid",
              gridTemplateColumns: "80px 240px 1fr 140px",
              gap: 32, padding: "28px 0",
              borderBottom: "1px solid var(--wimb-line)",
              alignItems: "flex-start",
            }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontWeight: 700, fontSize: 16, color: "var(--wimb-fg-0)" }}>{p.ep}</div>
                <div style={{ fontSize: 12, color: "var(--wimb-fg-3)" }}>{p.date}</div>
              </div>

              <div style={{ display: "flex", gap: 14, alignItems: "flex-start", minWidth: 0 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  backgroundImage: `url(${CURATOR_SM_PL})`,
                  backgroundSize: "cover", backgroundPosition: "center",
                  flexShrink: 0,
                }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
                  <a style={{ fontWeight: 700, fontSize: 16, color: "var(--wimb-fg-0)", cursor: "pointer" }}>{p.name}</a>
                  <div style={{ fontSize: 12, color: "var(--wimb-fg-2)" }}>{p.role}</div>
                  <div style={{ marginTop: 8, fontSize: 12, color: "var(--wimb-fg-3)" }}>
                    Discussed <span style={{ color: "var(--wimb-fg-1)" }}>{p.track}</span>
                  </div>
                </div>
              </div>

              <div style={{
                fontSize: 16, lineHeight: "26px",
                letterSpacing: "-0.010em", color: "var(--wimb-fg-1)",
                textWrap: "pretty",
                borderLeft: "1px solid var(--wimb-line)",
                paddingLeft: 24,
              }}>
                <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
                {p.quote}
                <span style={{ color: "var(--wimb-fg-4)" }}>"</span>
              </div>

              <a style={{
                display: "flex", flexDirection: "column", gap: 6,
                alignItems: "flex-end", textAlign: "right", cursor: "pointer",
              }}>
                <div style={{
                  width: 140, height: 79, borderRadius: 4,
                  background: `url(${YT_THUMB_PL}) center / cover no-repeat`,
                  position: "relative",
                }}>
                  <div style={{
                    position: "absolute", inset: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(13,13,13,0.25)",
                  }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: "50%",
                      background: "rgba(13,13,13,0.7)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <div style={{ width: 0, height: 0, borderLeft: "8px solid var(--wimb-fg-0)", borderTop: "5px solid transparent", borderBottom: "5px solid transparent", marginLeft: 2 }} />
                    </div>
                  </div>
                  <div style={{
                    position: "absolute", right: 4, bottom: 4,
                    background: "rgba(13,13,13,0.85)",
                    padding: "2px 6px", borderRadius: 3,
                    fontSize: 11, color: "var(--wimb-fg-0)",
                    fontVariantNumeric: "tabular-nums",
                  }}>{p.timestamp}</div>
                </div>
                <div style={{ fontSize: 12, color: "var(--wimb-fg-2)" }}>Watch ↗</div>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ================== MORE FROM BILL HADER'S BAG ================== */}
      <section style={{
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 20,
          marginBottom: 48,
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: "50%",
            backgroundImage: `url(${CURATOR_SM_PL})`,
            backgroundSize: "cover", backgroundPosition: "center",
            flexShrink: 0,
          }} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            <Eyebrow>More from Bill Hader's bag</Eyebrow>
            <div style={{ fontSize: 12, color: "var(--wimb-fg-3)", letterSpacing: "-0.010em",}}>
              7 records picked alongside Abbey Road · Episode #214 · Feb 2019
            </div>
          </div>
          <a style={{
            fontSize: 14, color: "var(--wimb-fg-1)", letterSpacing: "-0.010em",
            cursor: "pointer",
          }}>See Bill Hader's page →</a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
          {HADER_BAG_PL.map((a) => (
            <AlbumCard
              key={a.title}
              cover={ALBUM_COVER_PL}
              title={a.title}
              artist={a.artist}
              year={a.year}
              picks={a.picks}
            />
          ))}
        </div>
      </section>

      {/* ================== PICKED ALONGSIDE ABBEY ROAD ================== */}
      <section style={{
        padding: "96px var(--wimb-gutter)",
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 48 }}>
          <Eyebrow>Picked alongside Abbey Road</Eyebrow>
          <div style={{ fontSize: 16, color: "var(--wimb-fg-3)" }}>
            Records most often appearing in the same bag across all 4 episodes.
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
          {ALONGSIDE_PL.map((a) => (
            <AlbumCard
              key={a.title}
              cover={ALBUM_COVER_PL}
              title={a.title}
              artist={a.artist}
              year={a.year}
              picks={a.picks}
            />
          ))}
        </div>
      </section>

      {/* ================== CONTEXTUAL CLOSING STRIP ================== */}
      <section style={{
        position: "relative",
        background: "var(--wimb-bg-1)",
        borderTop: "1px solid var(--wimb-line)",
        borderBottom: "1px solid var(--wimb-line)",
        padding: "96px var(--wimb-gutter)",
        overflow: "hidden",
      }}>
        {/* Soft atmospheric backdrop — mirrors the hero */}
        <div style={{
          position: "absolute", inset: "-80px",
          backgroundImage: `url(${ALBUM_COVER_PL})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(160px) saturate(0.4)",
          opacity: 0.18, transform: "scale(1.15)",
          zIndex: 0,
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(20,20,20,0.6) 100%)",
          zIndex: 1,
        }} />

        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{
            display: "flex", flexDirection: "column", gap: 12,
            textAlign: "center", marginBottom: 64,
          }}>
            <div style={{
              fontSize: 12, color: "var(--wimb-fg-3)",
              letterSpacing: "-0.010em",
            }}>Continue in the archive</div>
            <h2 style={{
              margin: 0, fontWeight: 400,
              fontSize: 56, lineHeight: "60px",
              letterSpacing: "-0.020em", color: "var(--wimb-fg-0)",
            }}>Keep digging.</h2>
            <p style={{
              margin: "8px auto 0", maxWidth: 480,
              fontSize: 16, lineHeight: "24px",
              letterSpacing: "-0.010em", color: "var(--wimb-fg-2)",
            }}>
              Abbey Road is one of 3,500 records logged here. Walk the canon, find a curator, or stumble into something you've never heard of.
            </p>
          </div>

          {/* Prev / center CTA / Next */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            gap: 64, alignItems: "center",
          }}>
            {/* Prev */}
            <a style={{
              display: "flex", gap: 20, alignItems: "center",
              padding: "20px", borderRadius: 6,
              border: "1px solid var(--wimb-line)",
              background: "var(--wimb-bg-2)",
              cursor: "pointer",
              transition: "border-color 120ms ease",
            }}
               onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--wimb-line-strong)"}
               onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--wimb-line)"}
            >
              <div style={{
                width: 80, height: 80, borderRadius: 3,
                background: `url(${ALBUM_COVER_PL}) center / cover no-repeat`,
                flexShrink: 0,
              }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 11, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                  marginBottom: 6,
                }}>← Previous record</div>
                <div style={{
                  fontWeight: 700, fontSize: 18, lineHeight: "22px",
                  color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>Aja</div>
                <div style={{
                  fontSize: 14, color: "var(--wimb-fg-2)",
                  letterSpacing: "-0.010em", marginTop: 2,
                }}>Steely Dan · 1977 · 4× picked</div>
              </div>
            </a>

            {/* Center CTA stack */}
            <div style={{
              display: "flex", flexDirection: "column", gap: 12,
              alignItems: "center", minWidth: 240,
            }}>
              <a style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                height: 44, padding: "0 24px",
                background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)",
                border: "none", borderRadius: 9999, cursor: "pointer",
                fontFamily: "var(--wimb-font-sans)", fontSize: 14, fontWeight: 700,
                letterSpacing: "-0.010em",
              }}>Browse all 3,500 records →</a>
              <a style={{
                fontSize: 12, color: "var(--wimb-fg-2)",
                letterSpacing: "-0.010em", cursor: "pointer",
              }}>or browse 575 curators →</a>
            </div>

            {/* Next */}
            <a style={{
              display: "flex", gap: 20, alignItems: "center",
              padding: "20px", borderRadius: 6,
              border: "1px solid var(--wimb-line)",
              background: "var(--wimb-bg-2)",
              cursor: "pointer",
              transition: "border-color 120ms ease",
            }}
               onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--wimb-line-strong)"}
               onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--wimb-line)"}
            >
              <div style={{ flex: 1, minWidth: 0, textAlign: "right" }}>
                <div style={{
                  fontSize: 11, color: "var(--wimb-fg-3)",
                  letterSpacing: "-0.010em",
                  marginBottom: 6,
                }}>Next record →</div>
                <div style={{
                  fontWeight: 700, fontSize: 18, lineHeight: "22px",
                  color: "var(--wimb-fg-0)", letterSpacing: "-0.010em",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>OK Computer</div>
                <div style={{
                  fontSize: 14, color: "var(--wimb-fg-2)",
                  letterSpacing: "-0.010em", marginTop: 2,
                }}>Radiohead · 1997 · 6× picked</div>
              </div>
              <div style={{
                width: 80, height: 80, borderRadius: 3,
                background: `url(${ALBUM_COVER_PL}) center / cover no-repeat`,
                flexShrink: 0,
              }} />
            </a>
          </div>
        </div>
      </section>

      <Footer />

      {/* Sticky now-playing bar */}
      <NowPlayingBar player={player} />

      {/* Keyframes & helpers */}
      <style>{`
        @keyframes wimb-spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }
        @keyframes wimb-pulse {
          0%   { transform: scale(1);   opacity: 0.5; }
          100% { transform: scale(1.6); opacity: 0;   }
        }
        @keyframes wimb-eq {
          0%, 100% { height: 4px; }
          50%      { height: 14px; }
        }
      `}</style>
    </div>
  );
}

/* Tiny equalizer ornament used in the playing track row */
function Equalizer() {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 14 }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{
          width: 2, background: "var(--wimb-fg-0)",
          animation: `wimb-eq ${0.6 + i * 0.15}s ease-in-out ${i * 0.1}s infinite`,
        }} />
      ))}
    </div>
  );
}

/* ============================================================
   HeroTransport — the elegant transport control that lives
   directly beneath the sleeve. No overlay on the artwork —
   the album is fronted by a refined horizontal control:
   prev · play · next, plus a thin progress strip and the
   active-track label.
   ============================================================ */
function HeroTransport({ player, width, offsetLeft = 0 }) {
  const { idx, playing, t, play, prev, next, seek } = player;
  const has = idx >= 0;
  const active = has ? TRACKS_PL[idx] : null;
  const dur = has ? Math.min(30, active.durSec) : 30;
  const pct = has ? (t / dur) * 100 : 0;
  const onMainClick = () => play(has ? idx : 0);

  return (
    <div style={{
      width, marginLeft: offsetLeft,
      display: "flex", flexDirection: "column", gap: 14,
    }}>
      {/* Top row: label + thin progress */}
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
        <div style={{
          fontSize: 11, color: "var(--wimb-fg-3)",
          letterSpacing: "-0.010em",
          fontVariantNumeric: "tabular-nums",
          minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {has
            ? <>Now playing · {active.n} · <span style={{ color: "var(--wimb-fg-1)", textTransform: "none", letterSpacing: "-0.010em" }}>{active.title}</span></>
            : "Play album · 17 tracks · 30s previews"}
        </div>
        <div style={{ fontSize: 11, color: "var(--wimb-fg-3)", fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>
          {has ? `${fmt(t)} / ${fmt(dur)}` : "0:30 each"}
        </div>
      </div>

      <div
        onClick={(e) => {
          if (!has) { play(0); return; }
          const r = e.currentTarget.getBoundingClientRect();
          seek(((e.clientX - r.left) / r.width) * dur);
        }}
        style={{
          height: 2, background: "var(--wimb-line)",
          cursor: "pointer", position: "relative", overflow: "hidden",
        }}>
        <div style={{
          position: "absolute", inset: 0, width: `${pct}%`,
          background: "var(--wimb-fg-0)",
          transition: playing ? "none" : "width 200ms",
        }} />
      </div>

      {/* Controls row */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 4 }}>
        <button
          onClick={prev}
          disabled={!has}
          style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "transparent", border: "1px solid var(--wimb-line)",
            color: "var(--wimb-fg-1)", opacity: has ? 1 : 0.5,
            cursor: has ? "pointer" : "default",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M0 0h2v12H0zm12 0L4 6l8 6z"/></svg>
        </button>

        <button
          onClick={onMainClick}
          aria-label={playing ? "Pause" : "Play album"}
          style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            height: 56, padding: "0 28px 0 22px",
            background: "var(--wimb-fg-0)", color: "var(--wimb-bg-0)",
            border: "none", cursor: "pointer",
            borderRadius: 9999,
            fontFamily: "var(--wimb-font-sans)", fontSize: 16, fontWeight: 700,
            letterSpacing: "-0.010em",
            boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
            transition: "transform 160ms cubic-bezier(0.2,0,0.2,1)",
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1.0)"}
        >
          <span style={{
            width: 28, height: 28, borderRadius: "50%",
            background: "var(--wimb-bg-0)", color: "var(--wimb-fg-0)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {playing
              ? <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><rect x="1" y="0" width="2.5" height="10"/><rect x="6.5" y="0" width="2.5" height="10"/></svg>
              : <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M1 0 L9 5 L1 10 Z" /></svg>}
          </span>
          {playing ? "Pause" : (has ? "Resume" : "Play album")}
        </button>

        <button
          onClick={next}
          disabled={!has}
          style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "transparent", border: "1px solid var(--wimb-line)",
            color: "var(--wimb-fg-1)", opacity: has ? 1 : 0.5,
            cursor: has ? "pointer" : "default",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M0 0l8 6-8 6zm10 0h2v12h-2z"/></svg>
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { AlbumPlayer });
