// Cloudflare Worker: 天音澪 profile
// Data lives in KV (binding: PROFILE_KV, key: "profile") so news/links
// can be updated without touching code or pushing to GitHub quickly.
// Fallback data is used when KV is empty.

const FALLBACK = {
  name: "天音澪",
  reading: "あまね みお",
  tagline: "",
  links: [
    { label: "nekobox.jp", url: "https://nekobox.jp",
      icon: "https://unavatar.io/nekobox.jp" },
    { label: "X @tunacat_rk", url: "https://s.nekobox.jp/hnyybe",
      icon: "https://unavatar.io/twitter/tunacat_rk" },
    { label: "Bluesky", url: "https://bsky.app/profile/kspinkatama.bsky.social",
      icon: "https://unavatar.io/bluesky/kspinkatama.bsky.social" },
    { label: "X サブ @muq__u", url: "https://s.nekobox.jp/h4jv39",
      icon: "https://unavatar.io/twitter/muq__u" },
    { label: "Zeta", url: "https://s.nekobox.jp/1rqk9o",
      icon: "https://unavatar.io/s.nekobox.jp" },
    { label: "SNS一覧", url: "https://sns.nekobox.jp/tunabox/",
      icon: "https://unavatar.io/sns.nekobox.jp" },
  ],
  likes: ["プロセカ"],
  dislikes: [],
  hitokoto: "",
  news: [{ date: "2026-12-29", title: "プロフィールページを作りました" }],
};

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

function render(p) {
  const news = (p.news || [])
    .map((n) => `<li><time>${esc(n.date)}</time><span>${esc(n.title)}</span></li>`)
    .join("");
  const links = (p.links || [])
    .map((l) => {
      let host = "";
      try { host = new URL(l.url).hostname; } catch (_) {}
      const iconSrc = l.icon || (host
        ? `https://unavatar.io/${esc(host)}` : "");
      const icon = iconSrc
        ? `<img src="${esc(iconSrc)}" alt="" width="22" height="22" loading="lazy" style="border-radius:50%">`
        : "";
      return `<a href="${esc(l.url)}">${icon}${esc(l.label)}</a>`;
    })
    .join("");
  const list = (arr) => (arr || []).map((a) => `<li>${esc(a)}</li>`).join("");
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.name)}</title>
<link rel="preload" as="video" href="https://cdn-nekobox.cc.cd/files/shibuya">
<style>
  *{box-sizing:border-box;-webkit-user-select:none;user-select:none} html{scroll-snap-type:y mandatory;scroll-behavior:smooth}
  body{margin:0;min-height:100vh;color:#eef2ff;
  font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;
  background:radial-gradient(1200px 800px at 80% -10%,#1b2a52,transparent),
  linear-gradient(160deg,#060b1a,#0a1230 55%,#060b1a);}
  .bg-video{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;pointer-events:none}
  .bg-shade{position:fixed;inset:0;z-index:-1;
  background:linear-gradient(180deg,rgba(6,11,26,.45),rgba(6,11,26,.78))}
  .topbar{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:5;
  display:flex;align-items:center;gap:12px;padding:14px 18px 14px 26px;border-radius:999px;
  background:rgba(120,150,210,.14);backdrop-filter:blur(10px) saturate(1.8) brightness(1.15);
  -webkit-backdrop-filter:blur(10px) saturate(1.8) brightness(1.15);
  border:1px solid rgba(255,255,255,.35);
  box-shadow:0 8px 32px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.18)}
  .logo{font-weight:700;letter-spacing:.06em;margin-right:10px;white-space:nowrap}
  .topnav{display:flex;gap:2px}
  .topnav a{color:#dbe6ff;text-decoration:none;font-size:14px;padding:9px 18px;border-radius:999px;white-space:nowrap;
  transition:background .3s,color .3s}
  .topnav a:first-child{background:rgba(138,180,255,.22);color:#fff}
  .topnav a:hover{background:rgba(255,255,255,.12)}
  @media (max-width:640px){.logo{display:none}.topbar{top:12px;padding:6px}}
  main{max-width:760px;margin:0 auto;padding:0 24px 64px}
  .hero{scroll-snap-align:start;min-height:100svh;display:flex;flex-direction:column;justify-content:center}
  .block{scroll-snap-align:start;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:80px 0}
  h1{font-size:clamp(44px,9vw,84px);letter-spacing:.08em;margin:0;font-weight:600}
  .reading{color:#9db4e8;letter-spacing:.35em;margin-top:10px}
  .scroll-cue{margin-top:48px;color:#cfe0ff;letter-spacing:.5em;font-size:12px}
  .scroll-cue span{display:block;margin-top:6px;letter-spacing:.2em;color:#8ab4ff}
  .card{margin-top:40px;padding:28px;border-radius:20px;
  background:rgba(120,150,210,.12);border:1px solid rgba(255,255,255,.3);
  backdrop-filter:blur(12px) saturate(180%) brightness(1.12);-webkit-backdrop-filter:blur(12px) saturate(180%) brightness(1.12);
  box-shadow:0 24px 60px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.18)}
  h2{font-size:13px;letter-spacing:.3em;color:#8ab4ff;margin:0 0 16px;font-weight:600}
  ul{list-style:none;margin:0;padding:0} li{padding:10px 0;border-top:1px solid rgba(160,190,255,.14)}
  li:first-child{border-top:0} time{color:#8ab4ff;margin-right:16px;font-variant-numeric:tabular-nums}
  .acts li span{color:#8ab4ff;margin-right:16px}
  nav{display:flex;gap:12px;flex-wrap:wrap;margin-top:40px}
  nav a{color:#eef2ff;text-decoration:none;padding:12px 20px;border-radius:999px;
  background:rgba(120,150,210,.12);border:1px solid rgba(255,255,255,.3);
  backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
  nav a{transition:transform .45s cubic-bezier(.34,1.56,.64,1),border-color .3s,background .3s}
  nav a:hover{border-color:#8ab4ff;transform:scale(1.05)}
  nav a:active{transform:scale(.96)}
  .card{position:relative;overflow:hidden}
  .card::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.09) 45%,transparent 60%);
  background-size:250% 100%;animation:shimmer 7s ease-in-out infinite}
  @keyframes shimmer{0%{background-position:120% 0}55%,100%{background-position:-120% 0}}
  .topbar,.card,nav a{--mx:50%;--my:0%}
  .topbar::before,.card::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:radial-gradient(220px circle at var(--mx) var(--my),rgba(255,255,255,.28),transparent 65%)}
  .topbar{position:fixed;transition:transform .5s cubic-bezier(.34,1.8,.64,1)}
  .topbar:active{transform:translateX(-50%) scale(1.04,.96)}
  nav a:active{transform:scale(1.08,.94)}
  .topbar:active,.card:active{box-shadow:0 14px 44px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.5),inset 0 -1px 0 rgba(255,255,255,.35)}
  .topbar:hover{transform:translateX(-50%) scale(1.02)}
  nav a{display:inline-flex;align-items:center;gap:8px}
  nav img{border-radius:4px}
  footer{margin-top:56px;color:#7d90bd;font-size:13px;letter-spacing:.12em}
  @media (max-width:640px){
    .topnav{gap:14px}
    main{padding:0 16px 48px}
    h1{font-size:52px}
    .card{padding:20px;margin-top:24px}
    nav{gap:8px}
    nav a{padding:10px 14px;font-size:14px}
  }
  #loader{position:fixed;inset:0;z-index:10;display:grid;place-items:center;
  background:#060b1a;transition:opacity .8s ease}
  #loader.done{opacity:0;pointer-events:none}
  #loader .name{font-size:28px;letter-spacing:.35em;color:#eef2ff}
  #loader .bar{width:160px;height:2px;margin:20px auto 0;background:rgba(138,180,255,.25);overflow:hidden}
  #loader .bar i{display:block;height:100%;width:40%;background:#8ab4ff;animation:slide 1.1s ease-in-out infinite}
  @keyframes slide{0%{transform:translateX(-100%)}100%{transform:translateX(400%)}}
</style></head><body>
<div id="loader"><div><div class="name">${esc(p.name)}</div><div class="bar"><i></i></div></div></div>
<video class="bg-video" id="bgv" autoplay muted loop playsinline preload="auto" src="https://cdn-nekobox.cc.cd/files/shibuya"></video>
<div class="bg-shade"></div>
<header class="topbar"><span class="logo">mio🐾nekobox.jp</span>
<nav class="topnav"><a href="/">ホーム</a><a href="https://nekobox.jp">nekobox.jp</a><a href="https://sns.nekobox.jp/tunabox/">SNS</a></nav></header>
<main>
  <div class="hero"><h1>${esc(p.name)}</h1>
  <div class="reading">${esc(p.reading)}</div>
  <div class="scroll-cue">SCROLL<span>⌄⌄⌄</span></div></div>
  <div class="block">
    <section class="card"><h2>お知らせ</h2><ul>${news}</ul></section>
    ${p.hitokoto ? `<section class="card"><h2>一言</h2><p>${esc(p.hitokoto)}</p></section>` : ""}
    <section class="card"><h2>好きなもの</h2><ul>${list(p.likes)}</ul></section>
    <section class="card"><h2>嫌いなもの</h2><ul>${list(p.dislikes)}</ul></section>
  </div>
  <div class="block"><section class="card"><h2>SNS</h2><nav>${links}</nav></section>
  <footer>© ${esc(p.name)}</footer></div>
</main>
<script>
  const v = document.getElementById("bgv"), l = document.getElementById("loader");
  const done = () => l.classList.add("done");
  v.addEventListener("canplay", done, { once: true });
  const play = () => v.play().catch(() => {});
  play();
  v.addEventListener("ended", () => { v.currentTime = 0; play(); });
  addEventListener("scroll", () => {
    const y = Math.min(scrollY / 600, 1);
    v.style.filter = "blur(" + (y * 14) + "px) brightness(" + (1 - y * .35) + ")";
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && v.paused) play();
  });
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.querySelectorAll(".topbar,.card,nav a").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });
  setTimeout(done, 4000);
</script></body></html>`;
}


const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)))
  .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64urlDecode = (str) => {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  return Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
};
async function signToken(env) {
  const payload = b64url(new TextEncoder().encode(JSON.stringify({ exp: Date.now() + 30 * 60 * 1000 })));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.ADMIN_PASSWORD),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return payload + "." + b64url(sig);
}
async function verifyToken(env, token) {
  try {
    if (!env.ADMIN_PASSWORD || !token) return false;
    const [payload, sig] = token.split(".");
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.ADMIN_PASSWORD),
      { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("HMAC", key, b64urlDecode(sig), new TextEncoder().encode(payload));
    if (!ok) return false;
    const data = JSON.parse(new TextDecoder().decode(b64urlDecode(payload)));
    return data.exp > Date.now();
  } catch (_) { return false; }
}
const cleanList = (v) => (Array.isArray(v) ? v : []).slice(0, 50)
  .map((x) => String(x || "").trim().slice(0, 100)).filter(Boolean);
const cleanNews = (v) => (Array.isArray(v) ? v : []).slice(0, 100).map((n, i) => ({
  id: String(n?.id || ("n" + Date.now() + "-" + i)).slice(0, 60),
  date: String(n?.date || "").trim().slice(0, 20),
  title: String(n?.title || "").trim().slice(0, 200),
  body: String(n?.body || "").trim().slice(0, 2000),
})).filter((n) => n.title || n.body);

function adminPage() {
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>admin</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;color:#eef2ff;background:linear-gradient(160deg,#060b1a,#0a1230 55%,#060b1a);min-height:100vh;
  font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif}
  main{max-width:720px;margin:0 auto;padding:48px 20px 80px}
  h1{letter-spacing:.2em;font-weight:600}
  label{display:block;margin-top:18px;color:#8ab4ff;font-size:13px;letter-spacing:.2em}
  input,textarea{width:100%;margin-top:8px;padding:12px;border-radius:12px;
  border:1px solid rgba(160,190,255,.3);background:rgba(16,26,54,.55);color:#eef2ff;font:inherit}
  textarea{line-height:1.6}
  button{padding:11px 22px;border-radius:999px;border:1px solid rgba(255,255,255,.25);
  background:rgba(43,76,155,.85);color:#fff;font-weight:600;cursor:pointer}
  button.ghost{background:rgba(16,26,54,.5)}
  button.danger{background:rgba(120,30,45,.75)}
  .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:18px}
  .card{margin-top:18px;padding:20px;border-radius:20px;border:1px solid rgba(160,190,255,.22);
  background:rgba(16,26,54,.42);backdrop-filter:blur(12px)}
  .hint{color:#9db4e8;font-size:13px;line-height:1.7}
  .msg{margin-top:16px;color:#a8c8ff;min-height:1.4em}
  .preview{margin-top:12px;padding:14px;border-radius:14px;background:rgba(6,11,26,.55);line-height:1.7;white-space:pre-wrap}
  .preview a{color:#8ab4ff}
  [hidden]{display:none!important}
</style></head><body><main>
<h1>admin</h1>
<section id="loginView">
  <p class="hint">ログインはこの画面だけ有効です。リロードすると、もう一度ログインが必要です。</p>
  <form id="loginForm">
    <label>ユーザー名<input id="user" autocomplete="username" value="admin"></label>
    <label>パスワード<input id="pass" type="password" autocomplete="current-password"></label>
    <div class="row"><button>ログイン</button></div>
    <div class="msg" id="loginMsg"></div>
  </form>
</section>
<section id="editorView" hidden>
  <div class="row" style="justify-content:space-between">
    <strong>お知らせ</strong>
    <span><button class="ghost" id="addNews" type="button">＋ 新規投稿</button>
    <button class="ghost" id="logout" type="button">ログアウト</button></span>
  </div>
  <p class="hint">太字は **文字**、リンクは [文字](https://example.com) と書けます。タイトルにも本文にも使えます。</p>
  <div class="row">
    <button class="ghost" id="boldBtn" type="button">太字にする</button>
    <button class="ghost" id="linkBtn" type="button">リンクにする</button>
  </div>
  <div id="newsList"></div>
  <label>一言<input id="hitokoto"></label>
  <label>好きなもの（1行に1つ）<textarea id="likes" rows="4"></textarea></label>
  <label>嫌いなもの（1行に1つ）<textarea id="dislikes" rows="4"></textarea></label>
  <div class="row"><button id="save" type="button">保存する</button></div>
  <div class="msg" id="saveMsg"></div>
</section>
<script>
let token = null, profile = null, lastField = null;
const $ = (id) => document.getElementById(id);
document.addEventListener("focusin", (e) => {
  if (e.target.matches("input,textarea")) lastField = e.target;
});
function wrapSelection(before, after, placeholder) {
  const el = lastField; if (!el) return;
  const a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a;
  const sel = el.value.slice(a, b) || placeholder;
  el.value = el.value.slice(0, a) + before + sel + after + el.value.slice(b);
  el.focus(); el.setSelectionRange(a + before.length, a + before.length + sel.length);
  el.dispatchEvent(new Event("input", { bubbles: true }));
}
$("boldBtn").onclick = () => wrapSelection("**", "**", "太字");
$("linkBtn").onclick = () => {
  const url = prompt("リンク先URL", "https://"); if (!url) return;
  wrapSelection("[", "](" + url + ")", "リンク");
};
function richInto(el, text) {
  el.textContent = "";
  const re = /\\*\\*([^*]+)\\*\\*|\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s)]+)\\)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    el.append(document.createTextNode(text.slice(last, m.index)));
    if (m[1] !== undefined) { const b = document.createElement("strong"); b.textContent = m[1]; el.append(b); }
    else { const a = document.createElement("a"); a.href = m[3]; a.textContent = m[2]; a.target = "_blank"; a.rel = "noreferrer"; el.append(a); }
    last = m.index + m[0].length;
  }
  el.append(document.createTextNode(text.slice(last)));
}
function newsCard(n) {
  const card = document.createElement("div"); card.className = "card"; card.dataset.id = n.id || ("n" + Date.now());
  const date = document.createElement("input"); date.type = "date"; date.className = "n-date";
  date.value = (n.date || "").replaceAll(".", "-").slice(0, 10);
  const title = document.createElement("input"); title.className = "n-title"; title.placeholder = "タイトル"; title.value = n.title || "";
  const body = document.createElement("textarea"); body.className = "n-body"; body.rows = 4;
  body.placeholder = "本文（空でもOK）"; body.value = n.body || "";
  const preview = document.createElement("div"); preview.className = "preview";
  const update = () => { preview.textContent = ""; const t = document.createElement("div"); richInto(t, title.value);
    const b = document.createElement("div"); richInto(b, body.value); preview.append(t, b); };
  title.oninput = update; body.oninput = update; update();
  const del = document.createElement("button"); del.type = "button"; del.className = "danger"; del.textContent = "この投稿を削除";
  del.onclick = () => { if (confirm("この投稿を削除しますか？")) card.remove(); };
  const dl = document.createElement("label"); dl.textContent = "日付"; dl.append(date);
  const tl = document.createElement("label"); tl.textContent = "タイトル"; tl.append(title);
  const bl = document.createElement("label"); bl.textContent = "本文"; bl.append(body);
  const row = document.createElement("div"); row.className = "row"; row.append(del);
  card.append(dl, tl, bl, preview, row);
  return card;
}
function renderEditor() {
  $("newsList").textContent = "";
  (profile.news || []).forEach((n) => $("newsList").append(newsCard(n)));
  $("hitokoto").value = profile.hitokoto || "";
  $("likes").value = (profile.likes || []).join("\\n");
  $("dislikes").value = (profile.dislikes || []).join("\\n");
}
$("addNews").onclick = () => {
  const today = new Date(); const pad = (x) => String(x).padStart(2, "0");
  const card = newsCard({ id: "n" + Date.now(), date: today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate()), title: "", body: "" });
  $("newsList").prepend(card); card.querySelector(".n-title").focus();
};
$("logout").onclick = () => location.reload();
$("loginForm").onsubmit = async (e) => {
  e.preventDefault(); $("loginMsg").textContent = "ログイン中…";
  const r = await fetch("/api/admin/login", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ user: $("user").value, pass: $("pass").value }) });
  if (!r.ok) { $("loginMsg").textContent = "ログインできませんでした。"; return; }
  const data = await r.json(); token = data.token; profile = data.profile;
  $("pass").value = ""; $("loginView").hidden = true; $("editorView").hidden = false; renderEditor();
};
$("save").onclick = async () => {
  const news = [...document.querySelectorAll("#newsList .card")].map((card) => ({
    id: card.dataset.id,
    date: card.querySelector(".n-date").value.replaceAll("-", "."),
    title: card.querySelector(".n-title").value.trim(),
    body: card.querySelector(".n-body").value.trim(),
  })).filter((n) => n.title || n.body);
  const payload = { news, hitokoto: $("hitokoto").value.trim(),
    likes: $("likes").value.split("\\n").map((x) => x.trim()).filter(Boolean),
    dislikes: $("dislikes").value.split("\\n").map((x) => x.trim()).filter(Boolean) };
  $("saveMsg").textContent = "保存中…";
  const r = await fetch("/api/admin/save", { method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + token },
    body: JSON.stringify(payload) });
  if (!r.ok) { $("saveMsg").textContent = "保存できませんでした。ログインし直してください。"; return; }
  profile = (await r.json()).profile; renderEditor();
  $("saveMsg").textContent = "保存しました。";
};
</script>
</main></body></html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let profile = FALLBACK;
    try {
      const raw = env.PROFILE_KV ? await env.PROFILE_KV.get("profile") : null;
      if (raw) profile = { ...FALLBACK, ...JSON.parse(raw) };
    } catch (_) { /* fall back silently */ }

    if (url.pathname === "/admin") {
      return new Response(adminPage(), {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
      });
    }
    if (url.pathname === "/api/admin/login" && request.method === "POST") {
      let data = {};
      try { data = await request.json(); } catch (_) {}
      const ok = !!env.ADMIN_PASSWORD &&
        data.user === (env.ADMIN_USER || "admin") && data.pass === env.ADMIN_PASSWORD;
      if (!ok) return Response.json({ error: "unauthorized" }, { status: 401 });
      return Response.json({ token: await signToken(env), profile },
        { headers: { "cache-control": "no-store" } });
    }
    if (url.pathname === "/api/admin/save" && request.method === "POST") {
      const token = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
      if (!(await verifyToken(env, token))) {
        return Response.json({ error: "unauthorized" }, { status: 401 });
      }
      let data = {};
      try { data = await request.json(); } catch (_) {}
      profile = { ...profile,
        hitokoto: String(data.hitokoto || "").trim().slice(0, 200),
        likes: cleanList(data.likes),
        dislikes: cleanList(data.dislikes),
        news: cleanNews(data.news),
      };
      await env.PROFILE_KV.put("profile", JSON.stringify(profile));
      return Response.json({ profile }, { headers: { "cache-control": "no-store" } });
    }
    if (url.pathname === "/api/profile") {
      return Response.json(profile, {
        headers: { "cache-control": "public, max-age=60" },
      });
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(render(profile), {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=60",
        },
      });
    }
    return new Response("Not found", { status: 404 });
  },
};
