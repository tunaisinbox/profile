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

const lines = (arr) => esc((arr || []).join("\n"));

function renderAdmin(p) {
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>admin</title>
<style>
  body{margin:0;color:#eef2ff;background:#060b1a;
  font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif}
  main{max-width:640px;margin:0 auto;padding:48px 20px}
  label{display:block;margin-top:20px;color:#8ab4ff;font-size:13px;letter-spacing:.2em}
  input,textarea{width:100%;margin-top:8px;padding:12px;border-radius:12px;box-sizing:border-box;
  border:1px solid rgba(160,190,255,.3);background:rgba(16,26,54,.5);color:#eef2ff}
  button{margin-top:24px;padding:13px 28px;border-radius:999px;border:0;
  background:#2b4c9b;color:#fff;font-weight:600;cursor:pointer}
</style></head><body><main>
<h1>admin</h1>
<form method="POST" action="/admin">
  <label>一言<input name="hitokoto" value="${esc(p.hitokoto || "")}"></label>
  <label>好きなもの（1行に1つ）<textarea name="likes" rows="5">${lines(p.likes)}</textarea></label>
  <label>嫌いなもの（1行に1つ）<textarea name="dislikes" rows="5">${lines(p.dislikes)}</textarea></label>
  <label>お知らせ（日付 | タイトル、1行に1つ）<textarea name="news" rows="5">${esc((p.news||[]).map(n=>n.date+" | "+n.title).join("\n"))}</textarea></label>
  <button>保存</button>
</form>
</main></body></html>`;
}

function checkBasicAuth(request, env) {
  const header = request.headers.get("authorization") || "";
  if (!header.startsWith("Basic ")) return false;
  try {
    const [user, pass] = atob(header.slice(6)).split(/:(.*)/s).slice(0, 2);
    return user === (env.ADMIN_USER || "admin") &&
      !!env.ADMIN_PASSWORD && pass === env.ADMIN_PASSWORD;
  } catch (_) { return false; }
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
      if (!checkBasicAuth(request, env)) {
        return new Response("Authentication required", {
          status: 401,
          headers: { "www-authenticate": 'Basic realm="admin", charset="UTF-8"' },
        });
      }
      if (request.method === "POST") {
        const form = await request.formData();
        const split = (v) => String(v || "").split("\n").map(s => s.trim()).filter(Boolean);
        profile = { ...profile,
          hitokoto: String(form.get("hitokoto") || ""),
          likes: split(form.get("likes")),
          dislikes: split(form.get("dislikes")),
          news: split(form.get("news")).map(line => {
            const [date, ...rest] = line.split("|").map(s => s.trim());
            return { date, title: rest.join(" | ") };
          }),
        };
        await env.PROFILE_KV.put("profile", JSON.stringify(profile));
        return Response.redirect(url.origin + "/", 303);
      }
      return new Response(renderAdmin(profile), {
        headers: { "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store" },
      });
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
