/* eslint-disable */
/* ============================================================
   CANON DATA — shared between the 3 approaches.
   Ranked by pick-count. Numbers loosely consistent w/ prior
   data (Kind of Blue 8×, Pet Sounds 7×, etc.)
   ============================================================ */

const CANON_DATA = [
  { rank:  1, title: "Kind of Blue",                       artist: "Miles Davis",            year: 1959, picks: 8, top: "Bill Hader",        genre: "Jazz" },
  { rank:  2, title: "Pet Sounds",                         artist: "The Beach Boys",         year: 1966, picks: 7, top: "Arlo Parks",        genre: "Pop" },
  { rank:  3, title: "Hounds of Love",                     artist: "Kate Bush",              year: 1985, picks: 6, top: "Black Pumas",       genre: "Art pop" },
  { rank:  4, title: "OK Computer",                        artist: "Radiohead",              year: 1997, picks: 6, top: "Andrew W.K.",       genre: "Rock" },
  { rank:  5, title: "Bitches Brew",                       artist: "Miles Davis",            year: 1970, picks: 5, top: "Bill Hader",        genre: "Jazz fusion" },
  { rank:  6, title: "Selected Ambient Works 85–92",  artist: "Aphex Twin",             year: 1992, picks: 5, top: "Axel Boman",        genre: "Ambient" },
  { rank:  7, title: "The Low End Theory",                 artist: "A Tribe Called Quest",   year: 1991, picks: 4, top: "Ali Shaheed Muhammad", genre: "Hip-hop" },
  { rank:  8, title: "Abbey Road",                         artist: "The Beatles",            year: 1969, picks: 4, top: "Bill Hader",        genre: "Rock" },
  { rank:  9, title: "Aja",                                artist: "Steely Dan",             year: 1977, picks: 4, top: "Anne Litt",         genre: "Jazz rock" },
  { rank: 10, title: "Ziggy Stardust",                     artist: "David Bowie",            year: 1972, picks: 4, top: "Andrew McMahon",    genre: "Glam rock" },
  { rank: 11, title: "Amnesiac",                           artist: "Radiohead",              year: 2001, picks: 3, top: "Arlo Parks",        genre: "Rock" },
  { rank: 12, title: "Journey in Satchidananda",           artist: "Alice Coltrane",         year: 1971, picks: 3, top: "Arooj Aftab",       genre: "Spiritual jazz" },
  { rank: 13, title: "King Tubbys Meets Rockers Uptown",   artist: "Augustus Pablo",         year: 1976, picks: 3, top: "Adam Freeland",     genre: "Dub" },
  { rank: 14, title: "Tender Buttons",                     artist: "Broadcast",              year: 2005, picks: 2, top: "Alvvays",           genre: "Electronic" },
  { rank: 15, title: "In the Aeroplane Over the Sea",      artist: "Neutral Milk Hotel",     year: 1998, picks: 2, top: "Best Coast",        genre: "Indie folk" },
  { rank: 16, title: "Sister Lovers",                      artist: "Big Star",               year: 1978, picks: 2, top: "Alex Winter",       genre: "Rock" },
];

const ALBUM_COVER_C = "assets/images/album-abbey-road.png";
const CURATOR_SM_C  = "assets/images/curator-portrait.png";

Object.assign(window, { CANON_DATA, ALBUM_COVER_C, CURATOR_SM_C });
