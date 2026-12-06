// ============================================================
//  ✏️  EDIT THIS FILE — everything personal lives here.
//  You don't need to touch index.html, style.css, or script.js.
// ============================================================

window.SITE = {
  // --- About her -------------------------------------------
  friendName: "Cloudia",            // her name, shown in the big title
  catName: "Mochi",                // her black & white cat's name
  fromPlace: "San Francisco, CA",               // where she's leaving from (e.g. "San Bruno")
  movingTo: "El Paso, Texas",
  fromGroup: "The Whole Crew",     // shown in the footer: "Made with love by ___"

  heroSubtitle:
    "Texas is lucky to get you. Here's everything we don't want you to forget, and every reason to come back and visit.",

  // --- Memories --------------------------------------------
  // Put files in the /media folder, then list them here.
  // type: "photo" or "video".  caption and date are optional.
  // Tip: iPhone .HEIC photos don't show in most browsers, so convert them to .jpg first.
  memories: [
    { type: "photo", src: "media/img1.webp", caption: "" },
    { type: "photo", src: "media/img2.webp", caption: "" },
    { type: "photo", src: "media/img3.webp", caption: "" },
    { type: "photo", src: "media/img4.webp", caption: "" },
    { type: "photo", src: "media/img5.webp", caption: "" },
    { type: "photo", src: "media/img6.webp", caption: "" },
    { type: "photo", src: "media/img7.webp", caption: "" },
    { type: "photo", src: "media/img8.webp", caption: "" },
    { type: "photo", src: "media/img9.webp", caption: "" },
    { type: "photo", src: "media/img0.webp", caption: "" },
    { type: "photo", src: "media/imgb.webp", caption: "" },
    { type: "photo", src: "media/imgc.webp", caption: "" },
    { type: "photo", src: "media/imge.webp", caption: "" },
    { type: "photo", src: "media/imgf.webp", caption: "" },
    { type: "photo", src: "media/imgg.webp", caption: "" },
  ],

  // --- Playlist --------------------------------------------
  // Her favorite songs. link can be YouTube / Spotify / Apple Music (or leave "").
  // Delete everything inside [ ] to hide this section.
  playlist: [
    { title: "Ribs ", artist: "Lorde", link: "https://open.spotify.com/track/2MvvoeRt8NcOXWESkxWn3g?si=1dbab587065e423f" },
    { title: "Birds of the Feather", artist: "Billie Eilish ", link: "https://open.spotify.com/track/1ZXGXdoQLz4GOnWMyipRjj?si=f9f2dc9c0c994e46" },
    { title: "Friend", artist: "BTS", link: "https://open.spotify.com/playlist/6auiDPH1ThK48B97wDSkqV?si=w_Y5bESnQkW7Q3OexGwVnw" },
    { title: "Magic Shop", artist: "BTS", link: "https://open.spotify.com/track/5MTGPkmiUuud9NkA0sl2nI?si=655f33e4364d4db0" },
  ],

  // --- Guestbook (Supabase) --------------------------------
  // Follow README.md step 2 to get these two values.
  // While they're empty, the guestbook runs in PREVIEW MODE
  // (messages only save in your own browser).
  supabaseUrl: "https://bkmjhxxygdynunuqeklm.supabase.co",       // e.g. "https://abcdefgh.supabase.co"
  supabaseAnonKey: "sb_publishable_8YvRpTCbAXJjVsWLH_XlBw_pzIcMIBG",   // the "anon public" or "publishable" key
};
