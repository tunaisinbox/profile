// Cloudflare Worker: 天音澪 profile
// Data lives in KV (binding: PROFILE_KV, key: "profile") so news/links
// can be updated without touching code or pushing to GitHub quickly.
// Fallback data is used when KV is empty.

const FALLBACK = {
  name: "天音澪",
  reading: "あまね みお",
  tagline: "",
  links: [
    { label: "nekobox.jp", url: "https://nekobox.jp" },
    { label: "X @tunacat_rk", url: "https://s.nekobox.jp/hnyybe" },
    { label: "Bluesky kspinkatama.bsky.social", url: "https://bsky.app/profile/kspinkatama.bsky.social" },
    { label: "サブ @muq__u", url: "https://s.nekobox.jp/h4jv39" },
    { label: "Zeta", url: "https://s.nekobox.jp/1rqk9o" },
    { label: "SNS一覧", url: "https://sns.nekobox.jp/tunabox/" },
  ],
  activities: ["Webサイト制作", "人間確認の実験", "プロセカ"],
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
      const icon = host
        ? `<img src="https://www.google.com/s2/favicons?domain=${esc(host)}&sz=64" alt="" width="18" height="18" loading="lazy">`
        : "";
      return `<a href="${esc(l.url)}">${icon}${esc(l.label)}</a>`;
    })
    .join("");
  const acts = (p.activities || [])
    .map((a, i) => `<li><span>0${i + 1}</span>${esc(a)}</li>`)
    .join("");
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.name)}</title>
<style>
  *{box-sizing:border-box} body{margin:0;min-height:100vh;color:#eef2ff;
  font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;
  background:radial-gradient(1200px 800px at 80% -10%,#1b2a52,transparent),
  linear-gradient(160deg,#060b1a,#0a1230 55%,#060b1a);}
  .bg-video{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
  .bg-shade{position:fixed;inset:0;z-index:-1;
  background:linear-gradient(180deg,rgba(6,11,26,.45),rgba(6,11,26,.78))}
  main{max-width:760px;margin:0 auto;padding:12vh 24px 64px}
  h1{font-size:clamp(44px,9vw,84px);letter-spacing:.08em;margin:0;font-weight:600}
  .reading{color:#9db4e8;letter-spacing:.35em;margin-top:10px}
  .card{margin-top:40px;padding:28px;border-radius:20px;
  background:rgba(16,26,54,.42);border:1px solid rgba(160,190,255,.28);
  backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%);
  box-shadow:0 24px 60px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.18)}
  h2{font-size:13px;letter-spacing:.3em;color:#8ab4ff;margin:0 0 16px;font-weight:600}
  ul{list-style:none;margin:0;padding:0} li{padding:10px 0;border-top:1px solid rgba(160,190,255,.14)}
  li:first-child{border-top:0} time{color:#8ab4ff;margin-right:16px;font-variant-numeric:tabular-nums}
  .acts li span{color:#8ab4ff;margin-right:16px}
  nav{display:flex;gap:12px;flex-wrap:wrap;margin-top:40px}
  nav a{color:#eef2ff;text-decoration:none;padding:12px 20px;border-radius:999px;
  background:rgba(16,26,54,.42);border:1px solid rgba(160,190,255,.28);
  backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
  nav a:hover{border-color:#8ab4ff}
  nav a{display:inline-flex;align-items:center;gap:8px}
  nav img{border-radius:4px}
  footer{margin-top:56px;color:#7d90bd;font-size:13px;letter-spacing:.12em}
</style></head><body>
<video class="bg-video" autoplay muted loop playsinline
  src="https://cdn-nekobox.cc.cd/files/1798485859176-13720434_3840_2160_60fps.mp4"></video>
<div class="bg-shade"></div><main>
  <h1>${esc(p.name)}</h1>
  <div class="reading">${esc(p.reading)}</div>
  ${p.tagline ? `<p>${esc(p.tagline)}</p>` : ""}
  <section class="card"><h2>お知らせ</h2><ul>${news}</ul></section>
  <section class="card"><h2>やっていること</h2><ul class="acts">${acts}</ul></section>
  <nav>${links}</nav>
  <footer>© ${esc(p.name)} — nekobox.jp</footer>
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
