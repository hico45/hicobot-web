// Lucide • lucide-license.txt
const icons = {
  "layout-dashboard":
    '<svg\n  class="lucide lucide-layout-dashboard"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="7" height="9" x="3" y="3" rx="1" />\n  <rect width="7" height="5" x="14" y="3" rx="1" />\n  <rect width="7" height="9" x="14" y="12" rx="1" />\n  <rect width="7" height="5" x="3" y="16" rx="1" />\n</svg>',
  tags: '<svg\n  class="lucide lucide-tags"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />\n  <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />\n  <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />\n</svg>',
  bell: '<svg\n  class="lucide lucide-bell"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M10.268 21a2 2 0 0 0 3.464 0" />\n  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />\n</svg>',
  shield:
    '<svg\n  class="lucide lucide-shield"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />\n</svg>',
  mic: '<svg\n  class="lucide lucide-mic"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 19v3" />\n  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />\n  <rect x="9" y="2" width="6" height="13" rx="3" />\n</svg>',
  "chart-column":
    '<svg\n  class="lucide lucide-chart-column"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M3 3v16a2 2 0 0 0 2 2h16" />\n  <path d="M18 17V9" />\n  <path d="M13 17V5" />\n  <path d="M8 17v-3" />\n</svg>',
  gift: '<svg\n  class="lucide lucide-gift"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 7v14" />\n  <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />\n  <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />\n  <rect x="3" y="7" width="18" height="4" rx="1" />\n</svg>',
  flame:
    '<svg\n  class="lucide lucide-flame"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />\n</svg>',
  music:
    '<svg\n  class="lucide lucide-music"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />\n  <circle cx="18" cy="16" r="3" />\n  <circle cx="6" cy="19" r="3" />\n</svg>',
  "sliders-horizontal":
    '<svg\n  class="lucide lucide-sliders-horizontal"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M10 5H3" />\n  <path d="M12 19H3" />\n  <path d="M14 3v4" />\n  <path d="M16 17v4" />\n  <path d="M21 12h-9" />\n  <path d="M21 19h-5" />\n  <path d="M21 5h-7" />\n  <path d="M8 10v4" />\n  <path d="M8 12H3" />\n</svg>',
  "log-out":
    '<svg\n  class="lucide lucide-log-out"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m16 17 5-5-5-5" />\n  <path d="M21 12H9" />\n  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />\n</svg>',
  "refresh-cw":
    '<svg\n  class="lucide lucide-refresh-cw"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />\n  <path d="M21 3v5h-5" />\n  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />\n  <path d="M8 16H3v5" />\n</svg>',
  "arrow-right":
    '<svg\n  class="lucide lucide-arrow-right"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M5 12h14" />\n  <path d="m12 5 7 7-7 7" />\n</svg>',
  users:
    '<svg\n  class="lucide lucide-users"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />\n  <path d="M16 3.128a4 4 0 0 1 0 7.744" />\n  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />\n  <circle cx="9" cy="7" r="4" />\n</svg>',
  hash: '<svg\n  class="lucide lucide-hash"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <line x1="4" x2="20" y1="9" y2="9" />\n  <line x1="4" x2="20" y1="15" y2="15" />\n  <line x1="10" x2="8" y1="3" y2="21" />\n  <line x1="16" x2="14" y1="3" y2="21" />\n</svg>',
  "chevron-right":
    '<svg\n  class="lucide lucide-chevron-right"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m9 18 6-6-6-6" />\n</svg>',
  trophy:
    '<svg\n  class="lucide lucide-trophy"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />\n  <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />\n  <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />\n  <path d="M4 22h16" />\n  <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />\n  <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />\n</svg>',
  radio:
    '<svg\n  class="lucide lucide-radio"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />\n  <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />\n  <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />\n  <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />\n  <circle cx="12" cy="12" r="2" />\n</svg>',
  server:
    '<svg\n  class="lucide lucide-server"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />\n  <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />\n  <line x1="6" x2="6.01" y1="6" y2="6" />\n  <line x1="6" x2="6.01" y1="18" y2="18" />\n</svg>',
};

("use strict");
const $ = (id) => document.getElementById(id),
  app = $("app"),
  api = (window.HICO_API || "").replace(/\/+$/, "");
const esc = (x) =>
  String(x ?? "").replace(
    /[&<>"']/g,
    (k) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        k
      ],
  );
const tabs = {
  home: ["Przegląd", "layout-dashboard"],
  auto: ["Autorole", "tags"],
  notify: ["Powiadomienia", "bell"],
  mod: ["Moderacja", "shield"],
  voice: ["TempVoice", "mic"],
  xp: ["Aktywność i XP", "chart-column"],
  wrapped: ["Server Wrapped", "gift"],
  streak: ["Passa", "flame"],
  music: ["Muzyka", "music"],
  rules: ["Moduły i komendy", "sliders-horizontal"],
};
let token = "",
  demo = false,
  profile,
  g,
  tab = "home",
  busy = false,
  timer;
const b64 = (data) =>
  btoa(String.fromCharCode(...new Uint8Array(data)))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
function toast(s) {
  clearTimeout(timer);
  $("toast").textContent = s;
  $("toast").hidden = false;
  timer = setTimeout(() => ($("toast").hidden = true), 6500);
}
async function request(path, data) {
  const headers = {};
  if (token) headers.Authorization = "Bearer " + token;
  if (data) headers["Content-Type"] = "application/json";
  let res;
  try {
    res = await fetch(api + path, {
      method: data ? "POST" : "GET",
      headers,
      body: JSON.stringify(data),
      credentials: "omit",
      cache: "no-store",
    });
  } catch {
    throw Error("Brak połączenia z API. Sprawdź tunel i adres w config.js.");
  }
  const obj = await res
    .json()
    .catch(() => ({ error: "Sprawdź połączenie z VPS." }));
  if (res.status === 401) {
    token = "";
    landing();
  }
  if (!res.ok || obj.error) throw Error(obj.error || "Błąd serwera.");
  return obj;
}
function landing() {
  demo = false;
  g = null;
  profile = null;
  tab = "home";
  app.innerHTML = `<section class="hero"><div><small><b></b> PANEL ADMINISTRATORA</small>
 <h1>Twój serwer.<br><em>Twoje zasady.</em></h1>
 <p>Rozdaj role, ustaw nagrody za passę i sprawdź, kto napędza rozmowy na Twoim Discordzie.</p>
 <div class="actions"><button id="login"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 5L9 4l.5 1.4q2.5-.5 5 0L15 4l4 1q3.5 5 4 12l-5 3-1.6-2 2-1.2-.5-.5q-6 3.2-12 0l-.5.5L7.5 18 6 20l-5-3Q1 11 5 5"/><g fill="#24183d"><ellipse cx="8" cy="12" rx="1.7" ry="2.1"/><ellipse cx="16" cy="12" rx="1.7" ry="2.1"/></g></svg>Zaloguj przez Discord</button><button class="quiet" id="demo">Zobacz demo ${icons["arrow-right"]}</button></div>
 <p class="hint" id="setup">Dostęp dla administratorów serwerów z hicoBOT.</p></div></section>
 <div class="highlights">${[
   ["tags", "Autorole", "Połącz reakcje z rolami."],
   ["chart-column", "Aktywność", "Porównaj rankingi XP."],
   ["flame", "Passa", "Nagradzaj regularność."],
 ]
   .map(
     ([i, t, s]) =>
       `<div>${icons[i]}<div><strong>${t}</strong><p>${s}</p></div></div>`,
   )
   .join("")}</div>`;
}
async function login() {
  if (!/^https:\/\/[a-z0-9.-]+$/i.test(api)) {
    $("setup").textContent =
      "Logowanie czeka na konfigurację adresu tunelu w config.js. Możesz otworzyć demo.";
    return;
  }
  const v = b64(crypto.getRandomValues(new Uint8Array(32)));
  sessionStorage.setItem("hico.verifier", v);
  const ch = b64(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v)),
  );
  location.assign(api + "/login?challenge=" + ch);
}
function sample() {
  demo = true;
  profile = {
    user: { name: "hico45" },
    guilds: [{ id: "1", name: "Ekipa hico" }],
  };
  const items = (names) =>
    names.map((name, i) => ({
      id: String(i + 1),
      name,
      allowed: true,
      safe: i !== 2,
    }));
  const rank = (names, values) =>
    names.map((name, i) => ({
      name,
      xp: values[i],
      level: Math.floor(Math.sqrt(values[i] / 100)),
    }));
  g = {
    id: "1",
    name: "Ekipa hico",
    members: 1248,
    online: 347,
    talking: 26,
    roles: items(["Bywalec", "Weteran", "Moderator", "Gracz", "Widz"]),
    channels: items([
      "ogólny",
      "ogłoszenia",
      "role",
      "logi",
      "passa",
      "wrapped",
    ]),
    voices: items(["Stwórz pokój", "Poczekalnia", "Gry"]),
    available: Object.keys(tabs),
    switch: {},
    auto: [
      {
        id: "1",
        title: "Wybierz swoją rolę",
        channel: "3",
        mode: "normal",
        pairs: [{ emoji: "🎮", role: "4" }],
      },
    ],
    notify: {
      youtube: {
        channel: "2",
        role: "5",
        accounts: [{ name: "hicoTV", key: "tv" }],
      },
      twitch: { accounts: [] },
      tiktok: { accounts: [] },
    },
    streak: { channel: "5", board: "5", rewards: { 7: "1", 30: "2" } },
    voice: { channel: "1", alerts: "2", count: 4 },
    mod: {
      roles: ["3"],
      log: "4",
      targets: ["moduł Muzyka", "moduł Wrapped", "!play", "!ban"],
      rules: { "!play": false },
    },
    wrapped: "6",
    xp: {
      text: 10,
      voice: 5,
      cooldown: 30,
      rank: {
        text: rank(
          ["Julka", "hico45", "Kuba", "Nika", "Mati"],
          [18740, 15300, 12240, 9500, 8400],
        ),
        voice: rank(
          ["Kuba", "Julka", "Mati", "Nika", "hico45"],
          [21100, 18750, 16340, 13200, 9450],
        ),
      },
    },
    music: { count: 2, songs: ["Echo – Zimowy wieczór", "Mila – Za oknem"] },
  };
  render();
}
const button = (label, cls = "") => `<button class="${cls}">${label}</button>`;
function form(
  action,
  fields,
  label = "Zapisz",
  hidden = {},
  warning = "",
  cls = "",
) {
  return `<form data-action="${action}" data-warning="${esc(warning)}">${Object.entries(
    hidden,
  )
    .map(([k, v]) => `<input type="hidden" name="${k}" value="${esc(v)}">`)
    .join("")}${fields}${button(label, cls)}</form>`;
}
function detach(action, value, message, extra = {}) {
  return value
    ? del(action + ".clear", { ...extra, expected: value }, message)
    : "";
}
function setting(action, fields, label, value, message, extra = {}) {
  return (
    '<div class="setting">' +
    form(action, fields, label, extra) +
    detach(action, value, message, extra) +
    "</div>"
  );
}
function select(name, label, options, value, empty) {
  return `<label>${label}<select name="${name}" ${empty === undefined ? "required" : ""}>${empty === undefined ? '<option value="">Wybierz…</option>' : `<option value="">${empty}</option>`}${options.map((o) => `<option value="${esc(o.id)}" ${value === o.id ? "selected" : ""}>${esc(o.name)}</option>`).join("")}</select></label>`;
}
const channel = (value, empty) =>
  select("channel", "Kanał tekstowy", g.channels, value, empty);
const role = (value, empty) =>
  select(
    "role",
    "Rola",
    g.roles.filter((x) => x.safe),
    value,
    empty,
  );
const mode = (value) =>
  select(
    "mode",
    "Tryb",
    [
      { id: "normal", name: "Wiele ról" },
      { id: "unique", name: "Jedna rola" },
      { id: "verify", name: "Weryfikacja" },
    ],
    value,
  );
const field = (key, label, max, placeholder = "", optional = false) =>
  `<label>${label}<input name="${key}" placeholder="${placeholder}" maxlength="${max}" ${optional ? "" : "required"}></label>`;
const num = (key, label, v, min, max) =>
  `<label>${label}<input name="${key}" type="number" min="${min}" max="${max}" value="${v}" required></label>`;
const card = (t, body) => `<section><h3>${t}</h3>${body}</section>`;
const row = (x, y) => `<div class="row"><span>${x}</span>${y}</div>`;
const del = (action, hidden, msg = "Usunąć to ustawienie?") =>
  form(action, "", "Usuń", hidden, msg, "danger");
const ref = (id, arr = g.roles) =>
  esc(arr.find((x) => x.id === id)?.name || "Brak");
function ranks(n = 10) {
  if (!g.xp) return "";
  return `<div class="cols">${["text", "voice"]
    .map((k) => {
      const list = g.xp.rank[k].slice(0, n);
      return card(
        icons[k === "text" ? "hash" : "mic"] +
          (k === "text" ? "Ranking tekstowy" : "Ranking głosowy"),
        list
          .map(
            (x, i) =>
              `<div class="rank"><strong>${i + 1}</strong><div><div>${esc(x.name)} <span>poz. ${x.level}</span></div><progress value="${x.xp}" max="${list[0].xp}"></progress></div><b>${x.xp.toLocaleString("pl")} XP</b></div>`,
          )
          .join("") || "<p>Brak zdobytych punktów.</p>",
      );
    })
    .join("")}</div>`;
}
function body() {
  if (tab === "home")
    return `<div class="summary">${[
      ["users", "Członkowie", g.members],
      ["radio", "Online", g.online],
      ["mic", "Na głosowych", g.talking],
      ["hash", "Kanały tekstowe", g.channels.length],
    ]
      .map(
        ([i, t, v]) =>
          `<section>${icons[i]}${t}<strong>${v?.toLocaleString("pl") ?? "—"}</strong></section>`,
      )
      .join(
        "",
      )}</div>${ranks(5)}${card("Szybkie ustawienia", `<div class="actions">${["auto", "notify", "streak"].map((k) => `<button class="quiet" data-tab="${k}">${icons[tabs[k][1]]}${tabs[k][0]}${icons["chevron-right"]}</button>`).join("")}</div>`)}`;
  if (!g.available.includes(tab) && tab !== "rules")
    return card(
      "Moduł niedostępny",
      "<p>Sprawdź, czy rozszerzenie zostało załadowane w bot.py i jest aktualne.</p>",
    );
  if (tab === "auto")
    return (
      card(
        "Nowy panel reakcji",
        form(
          "auto.create",
          field("title", "Tytuł", 256, "Wybierz rolę") +
            field("description", "Opis (opcjonalny)", 3500, "", true) +
            channel() +
            mode("normal"),
          "Opublikuj",
        ),
      ) +
      g.auto
        .map((p) =>
          card(
            esc(p.title) + " · #" + ref(p.channel, g.channels),
            p.pairs
              .map((x) =>
                row(
                  esc(x.emoji) + " · " + ref(x.role),
                  del("auto.remove", { id: p.id, emoji: x.emoji }),
                ),
              )
              .join("") +
              form(
                "auto.add",
                field("emoji", "Emoji", 100, "🎮") + role(),
                "Dodaj rolę",
                { id: p.id },
              ) +
              form("auto.mode", mode(p.mode), "Zmień tryb", { id: p.id }) +
              form(
                "auto.delete",
                "",
                "Usuń panel",
                { id: p.id },
                "Wyłączyć panel? Wiadomość pozostanie na Discordzie.",
                "danger",
              ),
          ),
        )
        .join("")
    );
  if (tab === "notify")
    return (
      card(
        "Domyślny kanał powiadomień",
        "<p>Bot używa go, gdy platforma nie ma własnego kanału.</p>" +
          setting(
            "notify.default",
            channel(g.notifyDefault),
            "Zapisz",
            g.notifyDefault,
            "Usunąć kanał domyślny? Platformy bez własnego kanału przestaną publikować.",
          ),
      ) +
      Object.entries(g.notify)
        .map(([platform, x], i) =>
          card(
            ["YouTube", "Twitch", "TikTok"][i],
            (platform === "tiktok"
              ? "<p>Twórca musi wcześniej połączyć konto z botem.</p>"
              : "") +
              x.accounts
                .map((a) =>
                  row(
                    esc(a.name),
                    del("notify.remove", { platform, account: a.key }),
                  ),
                )
                .join("") +
              form(
                "notify.add",
                field(
                  "account",
                  "Konto twórcy",
                  300,
                  "Login lub identyfikator",
                ),
                "Dodaj konto",
                { platform },
              ) +
              setting(
                "notify.channel",
                channel(x.channel),
                "Ustaw kanał",
                x.channel,
                g.notifyDefault
                  ? "Usunąć przypisanie i wrócić do kanału domyślnego?"
                  : "Odpiąć kanał i zatrzymać publikację z tej platformy?",
                { platform },
              ) +
              (!x.channel
                ? '<p class="hint">' +
                  (g.notifyDefault
                    ? "Domyślnie · #" + ref(g.notifyDefault, g.channels)
                    : "Brak kanału publikacji") +
                  "</p>"
                : "") +
              setting(
                "notify.role",
                role(x.role),
                "Zapisz rolę",
                x.role,
                "Odpiąć rolę od powiadomień? Rola pozostanie na serwerze.",
                { platform },
              ),
          ),
        )
        .join("")
    );
  if (tab === "mod")
    return (
      card(
        "Role moderatorów",
        "<p>Członkowie z tymi rolami mogą używać komend moderacyjnych bota, w tym banowania.</p>" +
          g.mod.roles
            .map((id) => row(ref(id), del("mod.remove", { role: id })))
            .join("") +
          form(
            "mod.add",
            select(
              "role",
              "Nowa rola moderatora",
              g.roles.filter((r) => r.allowed && !g.mod.roles.includes(r.id)),
            ),
            "Nadaj dostęp",
            {},
            "Przyznać wszystkim posiadaczom tej roli dostęp do moderacji bota?",
          ),
      ) +
      card(
        "Dziennik moderacji",
        setting(
          "mod.log",
          channel(g.mod.log),
          "Zapisz",
          g.mod.log,
          "Wyłączyć dziennik moderacji na Discordzie?",
        ),
      )
    );
  if (tab === "voice")
    return card(
      "Generator kanałów",
      `<p>Aktywne pokoje tymczasowe · ${g.voice.count}</p>` +
        form(
          "voice.set",
          select(
            "channel",
            "Kanał głosowy",
            g.voices,
            g.voice.channel,
            "Utwórz nowy kanał",
          ) + select("alerts", "Kanał powiadomień", g.channels, g.voice.alerts),
          "Ustaw generator",
        ) +
        (g.voice.channel
          ? row(
              "Generator · " + ref(g.voice.channel, g.voices),
              detach(
                "voice.generator",
                g.voice.channel,
                "Wyłączyć generator? Kanał pozostanie na serwerze.",
              ),
            )
          : "") +
        (g.voice.alerts
          ? row(
              "Powiadomienia · #" + ref(g.voice.alerts, g.channels),
              detach(
                "voice.alerts",
                g.voice.alerts,
                "Odpiąć kanał powiadomień TempVoice?",
              ),
            )
          : ""),
    );
  if (tab === "wrapped")
    return card(
      "Publikacja podsumowania",
      "<p>Bot opublikuje podsumowanie serwera 1 stycznia o 02:00 czasu polskiego. Pierwsza publikacja przypada w 2028 roku.</p>" +
        setting(
          "wrapped.set",
          channel(g.wrapped),
          "Zapisz",
          g.wrapped,
          "Wyłączyć automatyczną publikację Wrapped? Statystyki pozostaną zapisane.",
        ),
    );
  if (tab === "xp")
    return (
      card(
        "Naliczanie punktów",
        "<p>Zmiany dotyczą kolejnych nagród. Ustaw 0 XP, aby wstrzymać naliczanie w danej kategorii.</p>" +
          form(
            "xp.set",
            num("text", "XP za wiadomość", g.xp.text, 0, 1000) +
              num("voice", "XP za minutę głosu", g.xp.voice, 0, 1000) +
              num("cooldown", "Odstęp wiadomości (s)", g.xp.cooldown, 1, 86400),
          ),
      ) + ranks()
    );
  if (tab === "streak")
    return (
      card(
        "Nagrody za passę",
        "<p>Każdy próg przyznaje jedną rolę. Ponowne zapisanie tego samego progu zastępuje nagrodę.</p>" +
          Object.entries(g.streak.rewards)
            .map(([days, id]) =>
              row(
                days + " " + (days === "1" ? "dzień" : "dni") + " · " + ref(id),
                del(
                  "streak.remove",
                  { days },
                  "Usunąć próg i zsynchronizować role?",
                ),
              ),
            )
            .join("") +
          form(
            "streak.set",
            num("days", "Liczba dni", 7, 1, 3650) + role(),
            "Zapisz nagrodę",
            {},
            "Zastosować nagrodę i zsynchronizować role uczestników?",
          ),
      ) +
      card(
        "Powiadomienia o passie",
        setting(
          "streak.channel",
          channel(g.streak.channel),
          "Zapisz",
          g.streak.channel,
          "Wyłączyć powiadomienia o utracie passy?",
        ),
      ) +
      card(
        "Ranking passy",
        setting(
          "streak.board",
          channel(g.streak.board),
          "Ustaw ranking",
          g.streak.board,
          "Zatrzymać aktualizacje rankingu? Ostatnia wiadomość i dane passy pozostaną.",
        ),
      )
    );
  if (tab === "music")
    return card(
      "Biblioteka MP3 · Google Drive",
      g.music
        ? `<p>Pliki w pamięci indeksu · ${g.music.count}. Lista pokazuje do 100 utworów. Pliki dodasz i usuniesz na Dysku Google.</p>${form("music.refresh", "", "Odśwież indeks")}${g.music.songs.map((s) => row(esc(s), "")).join("")}`
        : "<p>Biblioteka nie jest skonfigurowana lub ten serwer nie ma do niej dostępu.</p>",
    );
  if (tab === "rules")
    return (
      (g.mod
        ? card(
            "Dostęp do komend na tym serwerze",
            "<p>Blokada modułu obejmuje jego komendy. Zbieranie danych i zadania w tle działają dalej. Reguła konkretnej komendy ma pierwszeństwo przed regułą modułu.</p>" +
              Object.entries(g.mod.rules)
                .map(([target, on]) =>
                  row(
                    esc(target) + (on ? " · włączono" : " · wyłączono"),
                    form(
                      "mod.rule",
                      "",
                      "Usuń",
                      { target, value: "reset" },
                      "Usunąć regułę i przywrócić dziedziczenie uprawnień?",
                      "danger",
                    ),
                  ),
                )
                .join("") +
              form(
                "mod.rule",
                select(
                  "target",
                  "Moduł lub komenda",
                  g.mod.targets.map((id) => ({ id, name: id })),
                ) +
                  select("value", "Dostęp", [
                    { id: "on", name: "Włącz" },
                    { id: "off", name: "Wyłącz" },
                    { id: "reset", name: "Domyślny" },
                  ]),
                "Zastosuj",
              ),
          )
        : "<p>Do obsługi komend potrzebny jest moduł moderacji.</p>") +
      (Object.keys(g.switch).length
        ? card(
            "Właściciel bota · wszystkie serwery",
            "<p>Wyłączenie zatrzymuje również zbieranie danych i zadania w tle. Zmiana przetrwa restart.</p>" +
              Object.entries(g.switch)
                .map(([module, on]) =>
                  row(
                    esc(module),
                    form(
                      "switch",
                      "",
                      on ? "Wyłącz" : "Włącz",
                      { module, enable: String(!on) },
                      "Zmienić działanie modułu na WSZYSTKICH serwerach?",
                      on ? "danger" : "",
                    ),
                  ),
                )
                .join(""),
          )
        : "")
    );
}

function render() {
  app.innerHTML = `<div class="top"><div>${icons.server}<select id="server" aria-label="Serwer">${profile.guilds.map((s) => `<option value="${esc(s.id)}" ${s.id === g.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select></div><div>${demo ? "Demo · bez zapisu" : esc(profile.user.name)}<button class="quiet" id="exit">${icons["log-out"]}${demo ? "Zamknij" : "Wyloguj"}</button></div></div>
 <div class="layout"><aside>${Object.entries(tabs)
   .map(
     ([k, [name, i]]) =>
       `<button data-tab="${k}" class="${tab === k ? "active" : ""}">${icons[i]}${name}</button>`,
   )
   .join("")}</aside>
 <article><div class="heading"><div><small><b></b> ${demo ? "DANE PRZYKŁADOWE" : "HICOBOT ONLINE"}</small><h2>${tabs[tab][0]}</h2></div>${demo ? "" : '<button id="refresh" class="quiet" aria-label="Odśwież">' + icons["refresh-cw"] + "</button>"}</div>
 ${body()}${["auto", "notify", "streak"].includes(tab) ? '<p class="hint">Do samodzielnego odbioru dostępne są zwykłe role poniżej ról bota i administratora. Sprawdź również dostęp tych ról do prywatnych kanałów.</p>' : ""}</article></div>`;
  if (demo)
    app.querySelectorAll("form button").forEach((el) => {
      el.disabled = true;
      el.title = "Zapis niedostępny w demo";
    });
}
async function load(id) {
  g = await request("/guild/" + id);
  render();
}
async function run(fn) {
  if (busy) return;
  busy = true;
  app.inert = true;
  app.setAttribute("aria-busy", "true");
  try {
    await fn();
  } catch (err) {
    if (!g) landing();
    else if ($("server")) $("server").value = g.id;
    toast(err.message);
  } finally {
    busy = false;
    app.inert = false;
    app.removeAttribute("aria-busy");
  }
}
app.addEventListener("change", (e) => {
  if (e.target.id === "server") run(() => load(e.target.value));
});
app.addEventListener("click", (ev) => {
  const el = ev.target.closest("button");
  if (!el || busy) return;
  if (el.dataset.tab) {
    tab = el.dataset.tab;
    render();
    app
      .querySelector("aside .active")
      .scrollIntoView({ block: "nearest", inline: "nearest" });
    return;
  }
  if (el.id === "demo") sample();
  if (el.id === "login") run(login);
  if (el.id === "refresh") run(() => load(g.id));
  if (el.id === "exit")
    run(async () => {
      try {
        if (token) await request("/logout", {});
      } finally {
        token = "";
        landing();
      }
    });
});
app.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const f = ev.target;
  if (demo || busy || !token) return;
  if (f.dataset.warning && !confirm(f.dataset.warning)) return;
  const d = {
    action: f.dataset.action,
    ...Object.fromEntries(new FormData(f)),
  };
  if (d.action === "switch") d.enable = d.enable === "true";
  run(async () => {
    const res = await request("/guild/" + g.id, d);
    toast(res.message);
    await load(g.id);
  });
});
const hash = new URLSearchParams(location.hash.slice(1));
history.replaceState(null, "", location.pathname);
if (hash.has("ticket") && api)
  run(async () => {
    const verifier = sessionStorage.getItem("hico.verifier");
    sessionStorage.removeItem("hico.verifier");
    token = (
      await request("/session", { ticket: hash.get("ticket"), verifier })
    ).token;
    profile = await request("/me");
    if (!profile.guilds.length) {
      app.innerHTML =
        '<section><h2>Brak serwerów</h2><p>Bot musi być na serwerze, na którym masz uprawnienie Administrator.</p><button id="exit">Wyloguj</button></section>';
      return;
    }
    await load(profile.guilds[0].id);
  });
else {
  landing();
  if (hash.has("error"))
    toast(
      "Nie udało się potwierdzić logowania przez Discord. Spróbuj ponownie.",
    );
}
