(function () {
  const S = window.SITE || {};
  const $ = (sel) => document.querySelector(sel);

  // ---------- personal text ----------
  const name = S.friendName || "Bestie";
  document.title = `잘 가, ${name}! 💖`;
  $("#friend-name").textContent = name;
  $("#hero-sub").textContent = S.heroSubtitle || "";
  $("#cat-name").textContent = S.catName || "the cat";
  $("#from-place").textContent = S.fromPlace || "Home";
  $("#moving-to").textContent = S.movingTo || "Texas";
  document.querySelectorAll(".moving-to").forEach((el) => (el.textContent = S.movingTo || "Texas"));
  $("#from-group").textContent = S.fromGroup || "us";

  // ---------- floating hearts & notes ----------
  const floatyChars = ["♥", "♡", "♪", "★", "🐾", "♫"];
  const floatyColors = ["#ff9cc8", "#b9a3ff", "#ffc7a8", "#8fd9bd"];
  const floaties = $(".floaties");
  for (let i = 0; i < 16; i++) {
    const f = document.createElement("span");
    f.className = "floaty";
    f.textContent = floatyChars[i % floatyChars.length];
    f.style.left = Math.random() * 100 + "vw";
    f.style.fontSize = 12 + Math.random() * 18 + "px";
    f.style.color = floatyColors[i % floatyColors.length];
    f.style.animationDuration = 14 + Math.random() * 16 + "s";
    f.style.animationDelay = -Math.random() * 30 + "s";
    floaties.appendChild(f);
  }

  // ---------- cat ----------
  const meows = ["야옹!", "meow~", "don't go 🥺", "purrr…", "visit soon!", "냥냥 💕", "Texas? 🤠"];
  let meowTimer;
  $("#cat").addEventListener("click", () => {
    const speech = $("#speech");
    speech.textContent = meows[Math.floor(Math.random() * meows.length)];
    speech.classList.add("show");
    clearTimeout(meowTimer);
    meowTimer = setTimeout(() => speech.classList.remove("show"), 1800);
  });

  // ---------- memories ----------
  const tapes = ["rgba(255,191,220,.75)", "rgba(203,184,255,.7)", "rgba(191,240,220,.8)", "rgba(255,236,160,.8)"];

  function placeholder(m) {
    const d = document.createElement("div");
    d.className = "ph";
    const icon = document.createElement("span");
    icon.textContent = m.type === "video" ? "🎬" : "📷";
    const t = document.createElement("small");
    t.textContent = `add ${m.src || "a file"}`;
    d.append(icon, t);
    return d;
  }

  const gallery = $("#gallery");
  (S.memories || []).forEach((m, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid";
    fig.style.setProperty("--tilt", ((i % 5) - 2) * 1.3 + "deg");
    fig.style.setProperty("--tape", tapes[i % tapes.length]);

    let media;
    if (m.type === "video") {
      media = document.createElement("video");
      media.src = m.src;
      media.controls = true;
      media.playsInline = true;
      media.preload = "metadata";
      if (m.poster) media.poster = m.poster;
    } else {
      media = document.createElement("img");
      media.src = m.src;
      media.alt = m.caption || "A favorite memory";
      media.loading = "lazy";
      media.addEventListener("click", () => openLightbox(m));
    }
    media.addEventListener("error", () => media.replaceWith(placeholder(m)), { once: true });
    fig.appendChild(media);

    if (m.caption || m.date) {
      const cap = document.createElement("figcaption");
      cap.textContent = m.caption || "";
      if (m.date) {
        const d = document.createElement("span");
        d.className = "date";
        d.textContent = m.date;
        cap.appendChild(d);
      }
      fig.appendChild(cap);
    }
    gallery.appendChild(fig);
  });

  // ---------- lightbox ----------
  const lb = $("#lightbox");
  function openLightbox(m) {
    $("#lightbox-img").src = m.src;
    $("#lightbox-img").alt = m.caption || "";
    $("#lightbox-cap").textContent = m.caption || "";
    lb.showModal();
  }
  $("#lightbox-close").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

  // ---------- playlist ----------
  const tracks = S.playlist || [];
  if (!tracks.length) {
    $("#playlist").remove();
    $("#nav-playlist").remove();
  } else {
    const list = $("#playlist-list");
    tracks.forEach((t, i) => {
      const li = document.createElement("li");
      li.className = "track";
      li.innerHTML = `<span class="track-num"></span><span class="vinyl"></span><div class="track-info"><div class="track-title"></div><div class="track-artist"></div></div>`;
      li.querySelector(".track-num").textContent = i + 1;
      li.querySelector(".track-title").textContent = t.title;
      li.querySelector(".track-artist").textContent = t.artist || "";
      if (t.link) {
        const a = document.createElement("a");
        a.href = t.link;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = "▶";
        a.setAttribute("aria-label", `Play ${t.title}`);
        li.appendChild(a);
      }
      list.appendChild(li);
    });
  }

  // ---------- guestbook ----------
  const url = (S.supabaseUrl || "").trim().replace(/\/$/, "");
  const key = (S.supabaseAnonKey || "").trim();
  const useDb = Boolean(url && key);
  const api = `${url}/rest/v1/messages`;
  const headers = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`; // legacy anon JWT key
  const LOCAL_KEY = "farewell-notes-preview";

  if (!useDb) $("#preview-banner").hidden = false;

  // Turns a Supabase error into a plain-English hint shown on the page
  function explain(err) {
    const t = String((err && err.message) || err);
    if (/Failed to fetch|NetworkError|Load failed/i.test(t))
      return "Can't reach Supabase. Check supabaseUrl in config.js (it should look like https://xxxx.supabase.co), and check that the project isn't paused in your Supabase dashboard.";
    if (/Invalid API key|No API key|apikey/i.test(t))
      return "Supabase rejected the key. Re-copy the publishable/anon key into supabaseAnonKey (not the secret key), with no extra spaces.";
    if (/PGRST205|42P01|does not exist|Could not find the table/i.test(t))
      return "The messages table doesn't exist yet. Run supabase-setup.sql in Supabase → SQL Editor.";
    if (/42501|row-level security|permission denied/i.test(t))
      return "Supabase blocked it (permissions). Run the full supabase-setup.sql again in the SQL Editor.";
    return "Error: " + t.slice(0, 200);
  }

  async function fetchNotes() {
    if (!useDb) return JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
    const res = await fetch(`${api}?select=*&order=created_at.desc&limit=500`, { headers });
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
    return res.json();
  }

  async function saveNote(note) {
    if (!useDb) {
      const notes = JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
      const saved = { ...note, id: Date.now(), created_at: new Date().toISOString() };
      notes.unshift(saved);
      localStorage.setItem(LOCAL_KEY, JSON.stringify(notes));
      return saved;
    }
    const res = await fetch(api, {
      method: "POST",
      headers: { ...headers, Prefer: "return=representation" },
      body: JSON.stringify(note),
    });
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
    return (await res.json())[0];
  }

  const noteColors = ["#ffdcec", "#eee8ff", "#d9f6ea", "#fff3c4", "#dcefff", "#ffe4d6"];
  const seen = new Set();
  let firstRender = true;

  function hash(str) {
    let h = 0;
    for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) | 0;
    return Math.abs(h);
  }

  function timeLabel(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "";
    return d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  }

  function renderNotes(notes) {
    const board = $("#board");
    board.innerHTML = "";
    $("#board-empty").hidden = notes.length > 0;
    notes.forEach((n) => {
      const h = hash(n.id + n.name);
      const el = document.createElement("article");
      el.className = "note";
      if (!firstRender && !seen.has(n.id)) el.classList.add("new");
      seen.add(n.id);
      el.style.setProperty("--note", noteColors[h % noteColors.length]);
      el.style.setProperty("--tilt", ((h % 7) - 3) * 0.8 + "deg");

      const sticker = document.createElement("span");
      sticker.className = "note-sticker";
      sticker.textContent = n.sticker || "💖";
      const msg = document.createElement("p");
      msg.className = "note-msg";
      msg.textContent = n.message; // textContent = safe, no HTML injection
      const who = document.createElement("div");
      who.className = "note-name";
      who.textContent = "— " + n.name;
      const when = document.createElement("div");
      when.className = "note-time";
      when.textContent = timeLabel(n.created_at);

      el.append(sticker, msg, who, when);
      board.appendChild(el);
    });
    firstRender = false;
  }

  async function refresh() {
    try {
      renderNotes(await fetchNotes());
    } catch (err) {
      console.error(err);
      $("#form-status").textContent = "Couldn't load messages. " + explain(err);
    }
  }

  // form
  const fName = $("#f-name");
  const fMsg = $("#f-msg");
  fName.value = localStorage.getItem("farewell-name") || "";
  fMsg.addEventListener("input", () => ($("#count").textContent = fMsg.value.length));

  $("#note-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const note = {
      name: fName.value.trim().slice(0, 40),
      message: fMsg.value.trim().slice(0, 500),
      sticker: document.querySelector('input[name="sticker"]:checked').value,
    };
    if (!note.name || !note.message) return;

    const btn = $("#f-submit");
    const status = $("#form-status");
    btn.disabled = true;
    status.textContent = "Sticking it on…";
    try {
      await saveNote(note);
      localStorage.setItem("farewell-name", note.name);
      fMsg.value = "";
      $("#count").textContent = "0";
      status.textContent = "Posted! 💖";
      await refresh();
      $("#board").scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      console.error(err);
      status.textContent = "Oops, that didn't post. " + explain(err);
      btn.disabled = false;
      return; // keep the error visible
    }
    btn.disabled = false;
    setTimeout(() => (status.textContent = ""), 4000);
  });

  refresh();
  // Live-ish updates during the party: re-check for new notes every 20s
  if (useDb) setInterval(() => { if (!document.hidden) refresh(); }, 20000);
})();
