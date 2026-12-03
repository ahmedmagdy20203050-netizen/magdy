import { build } from 'esbuild';
import { marked } from 'marked';
import matter from 'gray-matter';
import fs from 'node:fs';
import path from 'node:path';

const SITE = (process.env.SITE_URL || 'https://saltplus.co').replace(/\/$/, '');
const PREVIEW = process.env.PREVIEW === '1'; // preview: show drafts + noindex
const NOINDEX = PREVIEW || process.env.NOINDEX === '1';
const GA = process.env.GA4_ID || '';
const OUT = 'dist';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const w = (f, c) => { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), c); };

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync('static', OUT, { recursive: true });

await build({
  entryPoints: ['src/main.tsx'], bundle: true, minify: true, format: 'esm', splitting: true,
  outdir: path.join(OUT, 'assets'), loader: { '.png': 'dataurl' }, logLevel: 'error',
  define: { 'process.env.NODE_ENV': '"production"' },
});

const NAME = 'Salt Plus';
const TAGLINE = 'شريكك المتكامل للنمو';
const DESC_HOME = 'Salt Plus شريك نمو متكامل يجمع بين استراتيجية الأعمال وتحليل البيانات والتسويق والتقنية للمطاعم والأعمال والمؤثرين في ثمانية أسواق عربية ودولية.';
const robotsMeta = NOINDEX ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow, max-image-preview:large">';
const gaTag = GA ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(GA)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(GA)}');</script>` : '';
const trackJs = `<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';var n=h.indexOf('wa.me')>-1?'whatsapp_click':h.indexOf('tel:')===0?'phone_click':h.indexOf('mailto:')===0?'email_click':'';if(n&&window.gtag)gtag('event',n,{link_url:h});});</script>`;

const orgLd = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': SITE + '/#organization', name: NAME,
  alternateName: 'سولت بلس', url: SITE + '/', logo: SITE + '/logo.png', slogan: 'Your Integrated Growth Partner',
  description: DESC_HOME, email: 'support@saltplus.co', telephone: '+966507808098',
  address: { '@type': 'PostalAddress', addressCountry: 'SA', addressLocality: 'جدة', streetAddress: 'حي الزهرة، مبنى رقم 46' },
  areaServed: ['EG', 'SA', 'JO', 'KW', 'DE', 'US', 'LY', 'AE'],
};
const siteLd = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: NAME, inLanguage: 'ar', publisher: { '@id': SITE + '/#organization' } };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const head = ({ title, desc, p, type = 'website', extra = '', img = '' }) => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${robotsMeta}
<link rel="canonical" href="${SITE}${p}">
<link rel="alternate" hreflang="ar" href="${SITE}${p}">
<link rel="alternate" hreflang="x-default" href="${SITE}${p}">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${p}"><meta property="og:locale" content="ar_AR">
<meta property="og:image" content="${img ? SITE + img : SITE + '/logo.png'}"><meta name="twitter:card" content="${img ? 'summary_large_image' : 'summary'}">${img ? `<meta name="twitter:image" content="${SITE}${img}">` : ''}
<link rel="icon" href="/logo.png">
<link rel="alternate" type="application/rss+xml" title="${NAME}" href="/rss.xml">
${extra}${gaTag}`;

// ---------- Home ----------
const css = fs.readdirSync(path.join(OUT, 'assets')).filter((f) => f.endsWith('.css')).map((f) => `<link rel="stylesheet" href="/assets/${f}">`).join('');
const js = fs.readdirSync(path.join(OUT, 'assets')).filter((f) => f.startsWith('main') && f.endsWith('.js'))[0];
const CAPS = ['تطوير الأعمال واستراتيجيات النمو', 'تحليل البيانات وذكاء الأعمال', 'التسويق عبر المؤثرين وإدارة الحملات', 'إدارة وسائل التواصل والحملات الإعلانية', 'تطوير المنتجات والأسواق', 'حلول الذكاء الاصطناعي والأتمتة', 'الإنتاج الإعلامي'];
const ASK = [
  ['ما طبيعة عمل Salt Plus؟', 'Salt Plus شريك نمو متكامل يجمع بين استراتيجية الأعمال وتحليل البيانات والتسويق والتقنية، عبر أربعة مجالات: المطاعم والضيافة، الأعمال والتجارة الإلكترونية، المؤثرون، والتقنية.'],
  ['ما الأسواق التي تعملون بها؟', 'نعمل حالياً في ثمانية أسواق: مصر، والمملكة العربية السعودية، والأردن، والكويت، وألمانيا، والولايات المتحدة الأمريكية، وليبيا، والإمارات العربية المتحدة.'],
  ['ما نماذج التعاون؟', 'ثلاثة نماذج: مشروعات محددة النطاق، وشراكات شهرية، وشراكات قائمة على الأداء.'],
  ['كيف نبدأ؟', 'تبدأ بمحادثة عن هدفك أو التحدي الذي تواجهه، ثم نحدد معاً الخطوة المناسبة ونموذج التعاون الأنسب.'],
];
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: ASK.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
const fallback = `<main id="seo-fallback" style="max-width:760px;margin:0 auto;padding:48px 20px;color:#eef1f6;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;line-height:1.9">
<h1>Salt Plus — ${TAGLINE}</h1>
<p>${esc(DESC_HOME)}</p>
<h2>خدماتنا</h2><ul>${CAPS.map((c) => `<li>${c}</li>`).join('')}</ul>
<h2>أسئلة شائعة</h2>${ASK.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('')}
<h2>تواصل معنا</h2>
<p><a href="mailto:support@saltplus.co" style="color:#DBB367">support@saltplus.co</a> · <a href="https://wa.me/966507808098" style="color:#DBB367">واتساب +966 50 780 8098</a></p>
<p>المملكة العربية السعودية — جدة — حي الزهرة — مبنى رقم 46</p>
<p><a href="/tech/" style="color:#DBB367">التقنية</a> · <a href="/blog/" style="color:#DBB367">المدونة</a></p></main>`;
w('index.html', `<!doctype html><html lang="ar" dir="rtl"><head>${head({ title: `${NAME} | ${TAGLINE}`, desc: DESC_HOME, p: '/' })}
${ld(orgLd)}${ld(siteLd)}${ld(faqLd)}${css}<style>html,body{background:#030a1c;margin:0}</style></head>
<body><div id="root">${fallback}</div><script type="module" src="/assets/${js}"></script>${trackJs}</body></html>`);

// ---------- Blog ----------
// Sveltia's rich-text editor escapes pasted markdown (\\## , \\- , \\*\\*). Undo that so pasted articles still render.
const unesc = (t) => t.replace(/\\([#*_\[\]()+\-.!>~|`])/g, '$1');
const slugify = (t) => t.replace(/<[^>]+>/g, '').trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase();
const addIds = (html) => { const toc = []; const out = html.replace(/<h2>(.*?)<\/h2>/g, (m, t) => { const id = slugify(t) || 'sec' + toc.length; toc.push([id, t.replace(/<[^>]+>/g, '')]); return `<h2 id="${id}">${t}</h2>`; }); return { html: out, toc }; };
const posts = fs.readdirSync('content/blog').filter((f) => f.endsWith('.md')).map((f) => {
  const { data, content } = matter(fs.readFileSync(path.join('content/blog', f), 'utf8'));
  const slug = data.slug || f.replace(/\.md$/, '');
  const date = new Date(data.date);
  return { slug, title: data.title, desc: String(data.description || '').trim(), date, image: data.image ? (String(data.image).startsWith('/') ? data.image : '/' + String(data.image).replace(/^(static\/)?/, '')) : '', imageAlt: data.image_alt || data.title, draft: !!data.draft, ...addIds(marked.parse(unesc(content))), words: content.split(/\s+/).length, mins: Math.max(1, Math.round(content.split(/\s+/).length / 180)) };

}).filter((p) => PREVIEW || !p.draft).sort((a, b) => b.date - a.date);

const minLabel = (n) => (n <= 1 ? 'دقيقة قراءة' : n === 2 ? 'دقيقتان قراءة' : `${n} دقائق قراءة`);
const fmt = (d) => new Intl.DateTimeFormat('ar-EG', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d);
const iso = (d) => d.toISOString().slice(0, 10);
const fonts = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap" rel="stylesheet">';
const blogCss = `<style>
:root{--g:#DBB367;--g2:#f0d49a;--bg:#030a1c;--ink:#eef1f6;--body:#d5dbe6;--mut:#9aa6bb;--card:#0a1530;--line:#1b2a4d}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:radial-gradient(1200px 520px at 50% -120px,#10265a 0%,rgba(3,10,28,0) 70%),var(--bg);color:var(--ink);font-family:'IBM Plex Sans Arabic',system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;line-height:1.9;font-size:18px;-webkit-font-smoothing:antialiased}
a{color:var(--g)}
header.site{display:flex;align-items:center;justify-content:space-between;padding:12px clamp(16px,4vw,40px);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5;background:rgba(3,10,28,.9);backdrop-filter:blur(10px)}
header.site img{height:44px;width:auto;display:block}header.site nav{display:flex;gap:clamp(14px,3vw,28px)}
header.site nav a{color:var(--ink);text-decoration:none;font-weight:500;font-size:16px;padding:10px 2px;min-height:44px;display:inline-flex;align-items:center;border-bottom:2px solid transparent}
header.site nav a:hover{color:var(--g)}header.site nav a[aria-current]{color:var(--g);border-bottom-color:var(--g)}
main{max-width:1040px;margin:0 auto;padding:clamp(24px,5vw,56px) clamp(16px,4vw,32px) 90px}
.crumbs{font-size:14px;color:var(--mut)}.crumbs a{color:var(--mut);text-decoration:none}.crumbs a:hover{color:var(--g)}
.eyebrow{display:inline-block;color:var(--g);font-weight:700;font-size:14px;letter-spacing:.04em;margin:28px 0 10px;padding:4px 14px;border:1px solid rgba(219,179,103,.45);border-radius:999px}
h1{font-size:clamp(28px,4.6vw,46px);line-height:1.45;font-weight:700;margin:0 0 18px;letter-spacing:-.01em}
.lead{font-size:clamp(18px,2.2vw,21px);color:var(--body);line-height:1.9;margin:0 0 22px;max-width:46em}
.meta{display:flex;flex-wrap:wrap;gap:8px 18px;color:var(--mut);font-size:15px;align-items:center}
.meta span+span::before{content:"·";margin-inline-end:18px;color:var(--line)}
.hero{padding-bottom:30px;border-bottom:1px solid var(--line);margin-bottom:38px}
.layout{display:grid;grid-template-columns:minmax(0,1fr);gap:40px}
@media(min-width:960px){.layout.has-toc{grid-template-columns:240px minmax(0,1fr);align-items:start}}
.toc{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:18px 20px;font-size:15px;line-height:1.7}
@media(min-width:960px){.toc{position:sticky;top:90px}}
.toc strong{display:block;color:var(--g);margin-bottom:8px;font-size:15px}.toc ol{margin:0;padding-inline-start:20px}.toc li{margin:6px 0}.toc a{color:var(--body);text-decoration:none}.toc a:hover{color:var(--g)}
article.post{max-width:720px;font-size:clamp(18px,2vw,20px);line-height:2.05;color:var(--body)}
article.post p{margin:0 0 1.35em}
article.post h2{font-size:clamp(23px,3vw,30px);line-height:1.5;color:var(--ink);margin:2.1em 0 .7em;padding-inline-start:16px;border-inline-start:4px solid var(--g);scroll-margin-top:90px}
article.post h3{font-size:clamp(20px,2.4vw,24px);line-height:1.6;color:var(--g2);margin:1.8em 0 .5em;scroll-margin-top:90px}
article.post ul,article.post ol{margin:0 0 1.4em;padding-inline-start:1.4em}article.post li{margin:.45em 0}article.post li::marker{color:var(--g)}
article.post strong{color:var(--ink)}
article.post a{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
article.post blockquote{margin:1.6em 0;padding:14px 22px;border-inline-start:4px solid var(--g);background:var(--card);border-radius:0 12px 12px 0;color:var(--ink);font-size:1.05em}
article.post img{display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid var(--line);margin:1.6em 0}
article.post table{width:100%;border-collapse:collapse;margin:1.6em 0;font-size:.92em}article.post th,article.post td{border:1px solid var(--line);padding:10px 14px;text-align:start}article.post th{background:var(--card);color:var(--g)}
article.post hr{border:0;border-top:1px solid var(--line);margin:2.4em 0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;margin-top:30px}
.card{display:flex;flex-direction:column;gap:6px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:24px;text-decoration:none;color:var(--ink);transition:border-color .2s,transform .2s}
.card:hover{border-color:var(--g);transform:translateY(-2px)}
.card h2{margin:0;font-size:20px;line-height:1.55;color:var(--ink)}.card p{margin:0;color:var(--mut);font-size:16px;line-height:1.8}.card .meta{margin-top:auto;padding-top:10px}.card .more{color:var(--g);font-weight:600;font-size:15px}
h2.sec{font-size:24px;color:var(--ink);margin:56px 0 0}
.cta{margin-top:56px;padding:clamp(22px,4vw,34px);border:1px solid rgba(219,179,103,.55);border-radius:18px;background:linear-gradient(135deg,#0c1a3c,#0a1530)}
.cta strong{font-size:clamp(20px,2.6vw,26px);display:block;margin-bottom:6px}.cta p{margin:0 0 14px;color:var(--body)}
.cta a.btn{display:inline-flex;align-items:center;min-height:48px;background:var(--g);color:#030a1c;font-weight:700;text-decoration:none;padding:12px 26px;border-radius:12px}.cta a.btn:hover{background:var(--g2)}
footer.site{border-top:1px solid var(--line);padding:30px 20px;text-align:center;color:var(--mut);font-size:15px}
:focus-visible{outline:2px solid var(--g);outline-offset:3px}
.hero-art,.metacol,.progress{display:none}
@media(max-width:600px){body{font-size:17px}.grid{grid-template-columns:1fr}header.site img{height:38px}}
</style>`;
const THEME = (process.env.THEME || 'd').toLowerCase();
const THEMES = {
a: '',
b: `<style>
:root{--bg:#f8f4ea;--ink:#0b1630;--body:#1f2a44;--mut:#5c6781;--card:#ffffff;--line:#e3dcc8;--g:#9c6f12;--g2:#7d5809}
body{background:var(--bg);color:var(--ink);font-size:19px}
header.site{background:#030a1c;border-bottom:0}header.site nav a{color:#eef1f6}header.site nav a:hover,header.site nav a[aria-current]{color:#DBB367;border-bottom-color:#DBB367}
.crumbs,.crumbs a{color:var(--mut)}
.hero{text-align:center;border-bottom:0;margin-bottom:10px}.hero .lead{margin-inline:auto;color:var(--mut)}.hero .meta{justify-content:center}
.eyebrow{color:var(--g);border-color:var(--g)}
h1{font-size:clamp(30px,5vw,52px);color:#0b1630}
.layout,.layout.has-toc{display:block;max-width:700px;margin:0 auto}.toc{display:none}
article.post{max-width:700px;font-size:clamp(19px,2.1vw,21px);line-height:2.15;color:var(--body)}
article.post h2{border-inline-start:0;padding:0;color:#0b1630;font-size:clamp(24px,3.2vw,32px);margin-top:2.4em}
article.post h2::after{content:"";display:block;width:56px;height:3px;background:#c9972b;margin-top:12px}
article.post h3{color:var(--g)}article.post strong{color:#0b1630}
.card{background:#fff;border-color:var(--line)}.card h2{color:#0b1630}.card .more{color:var(--g)}
.cta{background:#030a1c;border-color:#DBB367;color:#eef1f6}.cta p{color:#d5dbe6}.cta a.btn{background:#DBB367;color:#030a1c}
h2.sec{color:#0b1630}footer.site{color:var(--mut);border-color:var(--line)}
</style>`,
c: `<style>
body{background:#030a1c}
main{max-width:1100px;padding-top:0}
.crumbs{padding-top:22px}
.hero{background:linear-gradient(135deg,#0d2257 0%,#081633 60%,#0a1530 100%);border:1px solid var(--line);border-radius:24px;padding:clamp(28px,6vw,64px);margin:18px 0 36px;position:relative;overflow:hidden}
.hero::before{content:"";position:absolute;inset-inline-end:-80px;top:-80px;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,rgba(219,179,103,.35),rgba(219,179,103,0) 70%)}
.hero h1{color:var(--g);font-size:clamp(32px,5.6vw,58px);line-height:1.35;position:relative}
.eyebrow{background:var(--g);color:#030a1c;border:0}
.layout,.layout.has-toc{display:block}.toc{display:none}
article.post{max-width:none;background:#f6f2e8;color:#1c2540;border-radius:24px;padding:clamp(24px,5vw,60px);font-size:clamp(18px,1.9vw,20px);line-height:2}
article.post>*{max-width:720px;margin-inline:auto}
article.post h2{color:#0b1630;border:0;padding:0;font-size:clamp(24px,3.2vw,34px);counter-increment:sec;margin-top:2em}
article.post h2::before{content:counter(sec,arabic-indic);display:inline-flex;align-items:center;justify-content:center;width:1.7em;height:1.7em;border-radius:50%;background:#0b1630;color:#DBB367;font-size:.8em;margin-inline-end:12px;vertical-align:middle}
article.post{counter-reset:sec}
article.post h3{color:#8a6210}article.post strong{color:#0b1630}article.post a{color:#8a6210}
article.post li::marker{color:#b3811f}
article.post blockquote{background:#fff;color:#0b1630;border-inline-start-color:#b3811f}
</style>`,
d: `<style>
:root{--bg:#030a1c;--ink:#f2f5fa;--body:#dbe2ee;--mut:#8f9db6;--card:#0a1530;--line:#182750;--g:#DBB367;--g2:#f0d49a}
body{background:radial-gradient(900px 480px at 50% -80px,#0f2457,rgba(3,10,28,0) 70%),var(--bg)}
.progress{display:block;position:fixed;top:0;inset-inline:0;height:3px;z-index:20;background:transparent}.progress i{display:block;height:100%;width:0;background:linear-gradient(90deg,#DBB367,#f0d49a);margin-inline-start:0}
main{max-width:1240px}
.hero{text-align:center;border:0;margin-bottom:28px;padding-bottom:0}
.hero .eyebrow{border:0;background:rgba(219,179,103,.12);letter-spacing:.06em}
.hero h1{font-size:clamp(34px,5.4vw,62px);line-height:1.3;font-weight:700;letter-spacing:-.02em;max-width:17em;margin-inline:auto}
.hero h1 .sub{display:block;font-weight:400;color:var(--g);font-size:.62em;line-height:1.5;margin-top:.35em;letter-spacing:0}
.hero .lead{margin-inline:auto;font-size:clamp(18px,2vw,21px);color:var(--mut);max-width:34em}
.hero .meta{justify-content:center;display:none}
.hero-art{display:block;position:relative;aspect-ratio:21/8;min-height:180px;border-radius:24px;overflow:hidden;border:1px solid var(--line);margin:8px 0 56px;background:radial-gradient(520px 260px at 80% 20%,rgba(219,179,103,.28),rgba(219,179,103,0) 70%),radial-gradient(600px 300px at 15% 90%,rgba(58,104,216,.35),rgba(58,104,216,0) 70%),linear-gradient(135deg,#0b1a42,#050d24)}
.hero-art::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(219,179,103,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(219,179,103,.12) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse at center,#000 30%,transparent 80%);mask-image:radial-gradient(ellipse at center,#000 30%,transparent 80%)}
.hero-art span{position:absolute;inset-inline-start:28px;bottom:20px;font-weight:700;letter-spacing:.3em;font-size:14px;color:rgba(219,179,103,.8);text-transform:uppercase}
.layout,.layout.has-toc{display:grid;grid-template-columns:minmax(0,1fr);gap:36px;align-items:start}
@media(min-width:1100px){.layout.has-toc{grid-template-columns:230px minmax(0,700px) 210px;justify-content:center;gap:56px}}
@media(min-width:760px) and (max-width:1099px){.layout.has-toc{grid-template-columns:minmax(0,700px);justify-content:center}}
.toc{background:transparent;border:0;border-top:1px solid var(--line);border-radius:0;padding:14px 0 0;position:sticky;top:84px;font-size:15px}
.toc strong{color:var(--mut);font-weight:500;font-size:13px;letter-spacing:.06em;margin-bottom:6px}
.toc ol{list-style:none;padding:0;margin:0;counter-reset:t}.toc li{counter-increment:t;display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);margin:0;line-height:1.6}
.toc li::before{content:counter(t,arabic-indic);color:var(--mut);font-size:13px;min-width:1.2em;padding-top:2px}
.toc a{color:var(--body)}.toc a:hover{color:var(--g)}
.metacol{display:block;position:sticky;top:84px;border-top:1px solid var(--line);font-size:15px}
.metacol dl{margin:0}.metacol dt{color:var(--mut);font-size:13px;margin-top:14px}.metacol dd{margin:2px 0 0;color:var(--ink);padding-bottom:14px;border-bottom:1px solid var(--line)}
article.post{max-width:700px;margin-inline:auto;font-size:clamp(19px,2vw,21px);line-height:2.05;color:var(--body);counter-reset:sec}
article.post>p:first-child{font-size:1.14em;color:var(--ink);line-height:1.95}
article.post h2{border:0;padding:0;margin:2.4em 0 .6em;font-size:clamp(26px,3.4vw,36px);line-height:1.4;counter-increment:sec;color:var(--ink)}
article.post h2::before{content:counter(sec,arabic-indic) " /";display:block;color:var(--g);font-size:.5em;font-weight:500;letter-spacing:.1em;margin-bottom:.4em}
article.post p{margin-bottom:1.4em}
article.post a{color:var(--g)}
.cta{max-width:700px;margin-inline:auto}
@media(max-width:600px){.hero-art{aspect-ratio:16/9}}
.hero-img{display:none}
.hero-img{display:block;margin:8px 0 56px;border-radius:24px;overflow:hidden;border:1px solid var(--line);background:var(--card)}
.hero-img img{display:block;width:100%;height:auto;aspect-ratio:21/9;object-fit:cover}
article.post img{display:block;max-width:100%;height:auto;border-radius:16px}
article.post figure.inline{margin:2.2em 0}
article.post figure.inline img{width:100%;border:1px solid var(--line)}
article.post figure.inline figcaption{margin-top:.7em;font-size:.72em;line-height:1.7;color:var(--mut);text-align:start}
@media(max-width:600px){.hero-img img{aspect-ratio:16/9}}
</style>`};
const figs = (h) => h.replace(/<p>\s*<img ([^>]*?)alt="([^"]*)"([^>]*?)>\s*<\/p>/g, (m, a, alt, b) => `<figure class="inline"><img ${a}alt="${alt}"${b} loading="lazy">${alt ? `<figcaption>${alt}</figcaption>` : ''}</figure>`);
const metaCol = (p) => `<aside class="metacol" aria-label="معلومات المقال"><dl><dt>تاريخ النشر</dt><dd>${fmt(p.date)}</dd><dt>الكاتب</dt><dd>فريق ${NAME}</dd><dt>وقت القراءة</dt><dd>${p.mins <= 1 ? 'دقيقة واحدة' : p.mins === 2 ? 'دقيقتان' : p.mins + ' دقائق'}</dd></dl></aside>`;
const progressJs = `<script>(function(){var b=document.querySelector('.progress i');if(!b)return;function f(){var h=document.documentElement;var m=h.scrollHeight-h.clientHeight;b.style.width=(m>0?Math.min(100,h.scrollTop/m*100):0)+'%'}addEventListener('scroll',f,{passive:true});f()})();</script>`;
const hdr = (cur) => `<header class="site"><a href="/" aria-label="Salt Plus، الرئيسية"><img src="/logo.png" alt="Salt Plus" width="120" height="44"></a><nav aria-label="القائمة الرئيسية"><a href="/">الرئيسية</a><a href="/tech/"${cur === 'tech' ? ' aria-current="page"' : ''}>التقنية</a><a href="/blog/"${cur === true ? ' aria-current="page"' : ''}>المدونة</a><a href="https://wa.me/966507808098" rel="noopener">تواصل معنا</a></nav></header>`;
const ftr = `<footer class="site"><p>${NAME} — ${TAGLINE}</p><p><a href="mailto:support@saltplus.co">support@saltplus.co</a> · <a href="https://wa.me/966507808098">واتساب</a></p></footer>`;
const cta = `<aside class="cta"><strong>هل تريد خطة نمو لمشروعك؟</strong><p>ابدأ بمحادثة عن هدفك أو التحدي الذي تواجهه.</p><a class="btn" href="https://wa.me/966507808098" rel="noopener">تواصل عبر واتساب</a></aside>`;

const blogLd = { '@context': 'https://schema.org', '@type': 'Blog', '@id': SITE + '/blog/#blog', url: SITE + '/blog/', name: `مدونة ${NAME}`, inLanguage: 'ar', publisher: { '@id': SITE + '/#organization' } };
w('blog/index.html', `<!doctype html><html lang="ar" dir="rtl"><head>${head({ title: `المدونة | ${NAME}`, desc: `مقالات من ${NAME} عن نمو الأعمال والمطاعم والتسويق عبر المؤثرين والتقنية.`, p: '/blog/', extra: fonts })}${ld(orgLd)}${ld(blogLd)}${ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'المدونة', item: SITE + '/blog/' }] })}${blogCss}${THEMES[THEME] || ''}</head>
<body>${hdr(true)}<main><nav class="crumbs" aria-label="مسار التصفح"><a href="/">الرئيسية</a> › المدونة</nav><div class="hero"><span class="eyebrow">المدونة</span><h1>أفكار عملية لنمو أعمالك</h1><p class="lead">مقالات من فريق ${NAME} عن نمو الأعمال والمطاعم والتسويق عبر المؤثرين والتقنية.</p></div>
${posts.length ? `<div class="grid">${posts.map((p) => `<a class="card" href="/blog/${p.slug}/"><h2>${esc(p.title)}${p.draft ? ' (مسودة)' : ''}</h2><p>${esc(p.desc)}</p><div class="meta"><span>${fmt(p.date)}</span><span>${minLabel(p.mins)}</span></div><span class="more">اقرأ المقال ←</span></a>`).join('')}</div>` : '<p class="lead">لا توجد مقالات منشورة بعد.</p>'}
${cta}</main>${ftr}${trackJs}</body></html>`);

for (const p of posts) {
  const url = `/blog/${p.slug}/`;
  const art = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.desc, inLanguage: 'ar', datePublished: iso(p.date), dateModified: iso(p.date), mainEntityOfPage: SITE + url, image: p.image ? SITE + p.image : SITE + '/logo.png', author: { '@type': 'Organization', name: NAME, '@id': SITE + '/#organization' }, publisher: { '@id': SITE + '/#organization' } };
  const bc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'المدونة', item: SITE + '/blog/' }, { '@type': 'ListItem', position: 3, name: p.title, item: SITE + url }] };
  const others = posts.filter((o) => o.slug !== p.slug).slice(0, 3);
  w(`blog/${p.slug}/index.html`, `<!doctype html><html lang="ar" dir="rtl"><head>${head({ title: `${p.title} | ${NAME}`, desc: p.desc, p: url, type: 'article', img: p.image, extra: fonts + `<meta property="article:published_time" content="${iso(p.date)}">` })}${ld(art)}${ld(bc)}${blogCss}${THEMES[THEME] || ''}</head>
<body>${hdr(true)}<main><nav class="crumbs" aria-label="مسار التصفح"><a href="/">الرئيسية</a> › <a href="/blog/">المدونة</a> › ${esc(p.title)}</nav>
<div class="progress" aria-hidden="true"><i></i></div><header class="hero"><span class="eyebrow">${p.draft ? 'مسودة معاينة' : 'مقال'}</span><h1>${THEME === 'd' && p.title.includes(':') ? `<b>${esc(p.title.split(':')[0])}</b> <span class="sub">${esc(p.title.split(':').slice(1).join(':').trim())}</span>` : esc(p.title)}</h1><p class="lead">${esc(p.desc)}</p><div class="meta"><span>فريق ${NAME}</span><span><time datetime="${iso(p.date)}">${fmt(p.date)}</time></span><span>${minLabel(p.mins)}</span></div></header>${p.image ? `<figure class="hero-img"><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" width="1600" height="760" fetchpriority="high"></figure>` : `<div class="hero-art" aria-hidden="true"><span>${NAME}</span></div>`}
<div class="layout${p.toc.length > 1 ? ' has-toc' : ''}">${p.toc.length > 1 ? `<nav class="toc" aria-label="محتويات المقال"><strong>محتويات المقال</strong><ol>${p.toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>` : ''}
<article class="post">${figs(p.html)}</article>${metaCol(p)}</div>
${others.length ? `<section><h2 class="sec">مقالات ذات صلة</h2><div class="grid">${others.map((o) => `<a class="card" href="/blog/${o.slug}/"><h2>${esc(o.title)}</h2><p>${esc(o.desc)}</p><span class="more">اقرأ المقال ←</span></a>`).join('')}</div></section>` : ''}${cta}</main>${ftr}${trackJs}${progressJs}</body></html>`);
}

// ---------- Tech unit page ----------
const TECH_CAPS = [
  ['01', 'تطوير البرمجيات', 'Software Development', 'تطوير البرمجيات والحلول المخصصة لاحتياجات الشركات.', ['Custom Software Development', 'Web Applications', 'Mobile Applications', 'Enterprise Systems'], 'code', '#35c184'],
  ['02', 'حلول الذكاء الاصطناعي', 'AI Solutions', 'توظيف الذكاء الاصطناعي لتحويل البيانات والمعرفة إلى أدوات وقرارات وحلول عملية.', ['AI Agents', 'AI-Powered Applications', 'Intelligent Assistants', 'AI Integration'], 'ai', '#9b8cf2'],
  ['03', 'الأتمتة', 'Automation', 'تقليل الأعمال اليدوية وربط الأنظمة وتحسين كفاءة التشغيل.', ['Business Process Automation', 'Workflow Automation', 'API Integrations', 'CRM & Operational Automation'], 'gear', '#d4a94e'],
  ['04', 'المنصات الرقمية', 'Digital Platforms', 'بناء منصات رقمية متكاملة لإدارة الخدمات والعملاء والعمليات.', ['SaaS Platforms', 'Management Systems', 'Customer Portals', 'Multi-Tenant Platforms'], 'grid', '#5eb8e8'],
  ['05', 'التحول الرقمي', 'Digital Transformation', 'مساعدة الشركات على تطوير بنيتها الرقمية والانتقال إلى عمليات أكثر تكاملاً.', ['Digital Strategy', 'System Modernization', 'Technology Consulting', 'Digital Infrastructure'], 'trend', '#e8965e'],
];
const TECH_ICONS = {
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  ai: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="1.6"/><circle cx="20" cy="12" r="1.6"/><circle cx="12" cy="20" r="1.6"/><circle cx="4" cy="12" r="1.6"/><line x1="12" y1="5.6" x2="12" y2="9"/><line x1="18.4" y1="12" x2="15" y2="12"/><line x1="12" y1="18.4" x2="12" y2="15"/><line x1="5.6" y1="12" x2="9" y2="12"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><line x1="12" y1="2.5" x2="12" y2="5.5"/><line x1="12" y1="18.5" x2="12" y2="21.5"/><line x1="2.5" y1="12" x2="5.5" y2="12"/><line x1="18.5" y1="12" x2="21.5" y2="12"/><line x1="5.3" y1="5.3" x2="7.4" y2="7.4"/><line x1="16.6" y1="16.6" x2="18.7" y2="18.7"/><line x1="18.7" y1="5.3" x2="16.6" y2="7.4"/><line x1="7.4" y1="16.6" x2="5.3" y2="18.7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  trend: '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/>',
};
const techIcon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TECH_ICONS[k]}</svg>`;
const TECH_BUILD = [
  ['أنظمة إدارة الشركات والعمليات', 'Business Management Systems', 'أنظمة تنظّم العمليات اليومية وتجمع بيانات الشركة في مكان واحد.'],
  ['تطبيقات الهاتف والخدمات الرقمية', 'Mobile Applications', 'تطبيقات تقدّم خدمات الشركة لعملائها وفرقها على الهاتف.'],
  ['منتجات مدعومة بالذكاء الاصطناعي', 'AI-Powered Products', 'منتجات وحلول تستفيد من الذكاء الاصطناعي في أداء مهامها.'],
  ['منصات تحليل البيانات ودعم القرار', 'Data & Analytics Platforms', 'منصات تحوّل البيانات إلى مؤشرات تساعد على اتخاذ القرار.'],
];
const TECH_STEPS = [
  ['Discover', 'نفهم', 'نفهم نشاطك وتحدياتك واحتياجاتك الحقيقية.'],
  ['Design', 'نصمّم', 'نصمّم الحل والتجربة والبنية التقنية.'],
  ['Develop', 'نطوّر', 'نطوّر المنتج وننفّذ التكاملات المطلوبة.'],
  ['Deploy', 'نُطلق', 'نختبر الحل ونطلقه في بيئة التشغيل.'],
  ['Evolve', 'نُطوّر باستمرار', 'نتابع الأداء ونطوّر الحل مع نمو أعمالك.'],
];
const TECH_AUD = ['الشركات التي تحتاج إلى نظام لإدارة عملياتها.', 'الشركات التي تريد تطوير تطبيق أو منصة رقمية.', 'المؤسسات التي ترغب في إدخال الذكاء الاصطناعي إلى أعمالها.', 'الشركات التي تعاني من العمليات اليدوية وتكرار المهام.', 'رواد الأعمال الذين يريدون تحويل فكرة إلى منتج تقني.', 'الشركات التي تحتاج إلى تحديث أنظمتها وبنيتها الرقمية.'];
const TECH_UNITS = [['المطاعم والضيافة', 'F&B Growth'], ['الأعمال والتجارة الإلكترونية', 'Business Growth'], ['المؤثرون', 'Influencer Marketing'], ['التقنية', 'Technology Solutions']];
const TECH_MARKETS = [['مصر', 'EGYPT'], ['المملكة العربية السعودية', 'SAUDI ARABIA'], ['الأردن', 'JORDAN'], ['الكويت', 'KUWAIT'], ['ألمانيا', 'GERMANY'], ['الولايات المتحدة الأمريكية', 'UNITED STATES'], ['ليبيا', 'LIBYA'], ['الإمارات العربية المتحدة', 'UNITED ARAB EMIRATES']];
const TECH_TITLE = `التقنية | تطوير البرمجيات والذكاء الاصطناعي والأتمتة | ${NAME} TECH`;
const TECH_DESC = 'Salt Plus TECH وحدة تقنية متخصصة: تطوير البرمجيات والتطبيقات، وحلول الذكاء الاصطناعي، وأتمتة العمليات، والمنصات الرقمية، والتحول الرقمي للشركات.';
const fontsTech = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">';
const techCss = `<style>
:root{--dk:#060c08;--cr:#f5f1e9;--gr:#007948;--grt:#35c184}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--dk);color:var(--cr);font-family:'IBM Plex Sans Arabic',system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;line-height:1.9;font-size:18px;-webkit-font-smoothing:antialiased}
a{color:var(--grt)}
:focus-visible{outline:2px solid var(--grt);outline-offset:3px}
header.site{display:flex;align-items:center;justify-content:space-between;padding:12px clamp(16px,4vw,40px);border-bottom:1px solid rgba(245,241,232,.12);position:sticky;top:0;z-index:5;background:rgba(6,12,8,.88);backdrop-filter:blur(10px)}
header.site img{height:44px;width:auto;display:block}header.site nav{display:flex;gap:clamp(14px,3vw,28px)}
header.site nav a{color:var(--cr);text-decoration:none;font-weight:500;font-size:16px;padding:10px 2px;min-height:44px;display:inline-flex;align-items:center;border-bottom:2px solid transparent}
header.site nav a:hover{color:var(--grt)}header.site nav a[aria-current]{color:var(--grt);border-bottom-color:var(--grt)}
.crumbs{font-size:14px;color:rgba(245,241,232,.5);margin-bottom:34px}.crumbs a{color:rgba(245,241,232,.5);text-decoration:none}.crumbs a:hover{color:var(--grt)}
.band{padding:clamp(64px,9vw,120px) 0}
.band.dk{background:var(--dk);color:var(--cr)}
.band.cr{background:var(--cr);color:var(--dk)}
.band.gr{background:var(--gr);color:var(--cr)}
.wrap{max-width:1200px;margin:0 auto;padding:0 clamp(20px,5vw,48px)}
.kick{display:flex;align-items:center;justify-content:center;gap:14px;direction:ltr;margin-bottom:22px}
.kn{font-family:'Space Grotesk',system-ui,sans-serif;font-weight:500;font-size:13px;letter-spacing:.08em;border:1px solid currentColor;padding:5px 9px;color:var(--gr)}
.dk .kn{color:var(--grt)}
.ke{font-family:'Space Grotesk',system-ui,sans-serif;font-weight:700;font-size:13px;letter-spacing:.24em;text-transform:uppercase;color:var(--gr)}
.dk .ke{color:var(--grt)}
.band h2{font-size:clamp(32px,5vw,64px);line-height:1.35;font-weight:700;margin:0 auto 16px;text-align:center;max-width:16em;letter-spacing:-.01em}
.sub{font-size:clamp(17px,2vw,20px);line-height:1.95;text-align:center;max-width:42em;margin:0 auto 48px}
.cr .sub{color:rgba(6,12,8,.62)}
.dk .sub{color:rgba(245,241,232,.66)}
.hero{position:relative;overflow:hidden;padding:clamp(64px,9vw,120px) 0 clamp(72px,10vw,130px)}
.hero::before{content:"";position:absolute;inset:0;z-index:1;background-image:linear-gradient(rgba(245,241,232,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(245,241,232,.05) 1px,transparent 1px);background-size:72px 72px;-webkit-mask-image:radial-gradient(ellipse at 50% 0%,#000 25%,transparent 78%);mask-image:radial-gradient(ellipse at 50% 0%,#000 25%,transparent 78%)}
.hero .wrap{position:relative;z-index:2;text-align:center}
.hero h1{font-size:clamp(42px,8vw,104px);line-height:1.25;font-weight:700;margin:0 auto .35em;max-width:12em;letter-spacing:-.01em}
.hero .en{display:block;direction:ltr;font-family:'Space Grotesk',system-ui,sans-serif;font-weight:500;font-size:clamp(15px,1.9vw,21px);letter-spacing:.06em;color:var(--grt);margin-bottom:26px}
.hero .lead{font-size:clamp(18px,2.2vw,22px);line-height:2;color:rgba(245,241,232,.75);max-width:42em;margin:0 auto 36px}
.t-actions{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;min-height:52px;background:var(--gr);color:var(--cr);font-weight:700;font-size:17px;padding:13px 32px;border-radius:999px;text-decoration:none;border:1px solid var(--gr)}
.btn:hover{background:#00955a;border-color:#00955a}
.btn.ghost{background:transparent;color:var(--cr);border-color:rgba(245,241,232,.4)}
.btn.ghost:hover{border-color:var(--cr);background:transparent}
.btn.lite{background:var(--cr);color:var(--gr);border-color:var(--cr)}
.btn.lite:hover{background:#fff;border-color:#fff}
.t-msgs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid rgba(6,12,8,.16)}
.t-msgs div{padding:26px 28px;border-bottom:1px solid rgba(6,12,8,.16);font-size:19px;line-height:1.9}
.t-msgs b{color:var(--gr)}
.t-caps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
.t-caps .t-card{padding:24px}
.t-build{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.t-card{border:1px solid rgba(245,241,232,.16);padding:30px;background:transparent;transition:border-color .2s}
.dk .t-card:hover{border-color:var(--grt)}
.cr .t-card{border-color:rgba(6,12,8,.18)}
.cr .t-card:hover{border-color:var(--gr)}
.t-ic{display:block;margin-bottom:16px}
.t-ic svg{width:38px;height:38px;display:block}
.hero::after{content:"";position:absolute;inset:0;background:url('/tech/gulf-tech.webp') center 30%/cover no-repeat;opacity:.32;pointer-events:none}
.t-card .n{display:block;direction:ltr;text-align:start;font-family:'Space Grotesk',system-ui,sans-serif;font-weight:500;font-size:14px;letter-spacing:.2em;color:var(--grt)}
.cr .t-card .n{color:var(--gr)}
.t-card h3{margin:14px 0 2px;font-size:21px;line-height:1.5}
.t-card .en{direction:ltr;text-align:start;font-family:'Space Grotesk',system-ui,sans-serif;font-weight:500;font-size:13px;letter-spacing:.08em;margin-bottom:14px}
.dk .t-card .en{color:rgba(245,241,232,.5)}
.cr .t-card .en{color:rgba(6,12,8,.5)}
.t-card p{margin:0 0 16px;font-size:17px;line-height:1.9}
.dk .t-card p{color:rgba(245,241,232,.72)}
.cr .t-card p{color:rgba(6,12,8,.68)}
.t-chips{display:flex;flex-wrap:wrap;gap:8px;direction:ltr;list-style:none;padding:0;margin:0}
.t-chips li{font-family:'Space Grotesk',system-ui,sans-serif;font-weight:500;font-size:12.5px;color:var(--grt);border:1px solid rgba(245,241,232,.2);border-radius:999px;padding:7px 12px}
.cr .t-chips li{color:var(--gr);border-color:rgba(6,12,8,.2)}
.t-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;border-top:1px solid rgba(245,241,232,.16);list-style:none;padding:0;margin:0}
.t-steps li{padding:26px 18px;border-inline-start:1px solid rgba(245,241,232,.16)}
.t-steps .k{display:block;direction:ltr;text-align:start;font-family:'Space Grotesk',system-ui,sans-serif;font-weight:700;font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:var(--grt);margin-bottom:12px}
.t-steps .k b{display:block;font-weight:500;font-size:12px;color:rgba(245,241,232,.4);margin-bottom:6px;letter-spacing:.14em}
.t-steps h3{margin:0 0 8px;font-size:21px}
.t-steps p{margin:0;font-size:15.5px;line-height:1.85;color:rgba(245,241,232,.66)}
.t-aud{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 40px;list-style:none;padding:0;margin:0;border-top:1px solid rgba(6,12,8,.16)}
.t-aud li{position:relative;padding:20px 26px 20px 0;border-bottom:1px solid rgba(6,12,8,.16);color:rgba(6,12,8,.78);font-size:17.5px;padding-inline-start:26px;padding-inline-end:0}
.t-aud li::before{content:"";position:absolute;inset-inline-start:0;top:30px;width:9px;height:9px;background:var(--gr)}
.t-units{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:0 0 32px}
.t-units div{border:1px solid rgba(245,241,232,.16);padding:24px}
.t-units .on{border-color:var(--grt);background:rgba(53,193,132,.08)}
.t-units b{display:block;font-size:20px;margin-bottom:6px}
.t-units span{display:block;direction:ltr;text-align:start;font-family:'Space Grotesk',system-ui,sans-serif;font-weight:500;font-size:12.5px;letter-spacing:.08em;color:rgba(245,241,232,.5)}
.t-note{max-width:44em;margin:0 auto;text-align:center;color:rgba(245,241,232,.66);font-size:17px;line-height:1.95}
.cta-band{text-align:center}
.cta-band .kick .ke{color:var(--cr)}
.cta-band h2{color:var(--cr)}
.cta-band p{font-size:clamp(17px,2vw,20px);color:rgba(245,241,233,.85);max-width:38em;margin:0 auto 36px}
.cta-band .btn.ghost{border-color:rgba(245,241,233,.55);color:var(--cr)}
.cta-band .btn.ghost:hover{border-color:var(--cr)}
footer.site{border-top:1px solid rgba(245,241,232,.12);padding:34px 20px;text-align:center;color:rgba(245,241,232,.5);font-size:15px;background:var(--dk)}
footer.site a{color:var(--grt);text-decoration:none}
@media(max-width:900px){
.t-caps,.t-build,.t-units,.t-msgs,.t-aud{grid-template-columns:1fr}

.t-steps{grid-template-columns:1fr}
.t-steps li{border-inline-start:0;border-bottom:1px solid rgba(245,241,232,.16);padding:22px 4px}
header.site img{height:38px}
}
@media(max-width:600px){body{font-size:17px}}
</style>`;
const kick = (n, en) => `<div class="kick">${n ? `<span class="kn">${n}</span>` : ''}<span class="ke">${en}</span></div>`;
const techLd = { '@context': 'https://schema.org', '@type': 'Service', '@id': SITE + '/tech/#service', name: `${NAME} TECH`, url: SITE + '/tech/', description: TECH_DESC, inLanguage: 'ar', provider: { '@id': SITE + '/#organization' }, areaServed: [{ '@type': 'Country', name: 'Egypt' }, { '@type': 'Country', name: 'Saudi Arabia' }, { '@type': 'Country', name: 'Jordan' }, { '@type': 'Country', name: 'Kuwait' }, { '@type': 'Country', name: 'Germany' }, { '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'Libya' }, { '@type': 'Country', name: 'United Arab Emirates' }], hasOfferCatalog: { '@type': 'OfferCatalog', name: 'التخصصات التقنية', itemListElement: TECH_CAPS.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: c[1], alternateName: c[2], description: c[3] } })) } };
const techBc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'التقنية', item: SITE + '/tech/' }] };
w('tech/index.html', `<!doctype html><html lang="ar" dir="rtl"><head>${head({ title: TECH_TITLE, desc: TECH_DESC, p: '/tech/', img: '/tech/gulf-tech.webp', extra: fontsTech })}${ld(orgLd)}${ld(techLd)}${ld(techBc)}${techCss}</head>
<body>${hdr('tech')}<main>
<section class="band dk hero"><div class="wrap"><nav class="crumbs" aria-label="مسار التصفح"><a href="/">الرئيسية</a> › التقنية</nav>${kick('', 'SALT PLUS — TECH')}<h1>تقنية تدفع الأعمال إلى الأمام</h1><span class="en">Technology that moves business forward.</span><p class="lead">نحوّل احتياجات الأعمال إلى حلول تكنولوجية ذكية، وأنظمة رقمية قابلة للنمو. نصمّم ونطوّر البرمجيات، ونبني المنصات الرقمية، ونوظّف الذكاء الاصطناعي والأتمتة لمساعدة الشركات على تحسين عملياتها، وتطوير خدماتها، وتحقيق نمو أكثر كفاءة.</p><div class="t-actions"><a class="btn" href="https://wa.me/966507808098" rel="noopener">ابدأ مشروعك التقني</a><a class="btn ghost" href="#capabilities">تعرّف على تخصصاتنا</a></div></div></section>
<section class="band cr"><div class="wrap">${kick('01', 'The Challenge')}<h2>نبدأ من التحدي، لا من الأداة</h2><p class="sub">وحدة Tech متخصصة ومستقلة ضمن Salt Plus. تخدم الشركات والعملاء الخارجيين، وتدعم كذلك تطوير الأنظمة الداخلية لوحدات Salt Plus الأخرى.</p>
<div class="t-msgs"><div>لديك فكرة؟ <b>نبنيها.</b></div><div>لديك عمليات معقدة؟ <b>نؤتمتها.</b></div><div>لديك شركة تحتاج إلى أنظمة؟ <b>نطوّرها.</b></div><div>لديك تحدٍّ لا يحلّه الحل التقليدي؟ <b>نصمّم لك حلاً تقنياً يناسبه.</b></div></div></div></section>
<section class="band dk" id="capabilities"><div class="wrap">${kick('02', 'Our Capabilities')}<h2>التخصصات الأساسية</h2><p class="sub">خمسة تخصصات تقنية نقدّمها فعلياً لعملائنا.</p><div class="t-caps">${TECH_CAPS.map(([n, ar, en, d, tags, ic, col]) => `<article class="t-card"><span class="t-ic" style="color:${col}">${techIcon(ic)}</span><span class="n" style="color:${col}">${n}</span><h3>${ar}</h3><div class="en">${en}</div><p>${d}</p><ul class="t-chips">${tags.map((t) => `<li>${t}</li>`).join('')}</ul></article>`).join('')}</div></div></section>
<section class="band cr"><div class="wrap">${kick('03', 'What We Build')}<h2>ماذا نبني؟</h2><p class="sub">أنواع المنتجات والأنظمة التي نطوّرها لعملائنا.</p><div class="t-build">${TECH_BUILD.map(([ar, en, d]) => `<article class="t-card"><h3>${ar}</h3><div class="en">${en}</div><p>${d}</p></article>`).join('')}</div></div></section>
<section class="band dk"><div class="wrap">${kick('04', 'How We Work')}<h2>طريقة العمل</h2><p class="sub">لا نكتفي بتسلّم المتطلبات وتسليم الشيفرة. نرافقك من فهم المشكلة إلى التطوير والتشغيل.</p><ol class="t-steps">${TECH_STEPS.map(([en, ar, d], i) => `<li><span class="k"><b>0${i + 1}</b>${en}</span><h3>${ar}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="band cr"><div class="wrap">${kick('05', 'Who We Work With')}<h2>لمن نعمل؟</h2><p class="sub">نعمل مع الشركات والمؤسسات ورواد الأعمال في مراحل مختلفة من النمو.</p><ul class="t-aud">${TECH_AUD.map((a) => `<li>${a}</li>`).join('')}</ul></div></section>
<section class="band dk"><div class="wrap">${kick('06', 'Where We Have Worked')}<h2>أين عملنا؟</h2><p class="sub">خبرة عملية في العمل مع عملاء عبر ثمانية أسواق عربية ودولية.</p><div class="t-units">${TECH_MARKETS.map(([ar, en]) => `<div><b>${ar}</b><span>${en}</span></div>`).join('')}</div></div></section>
<section class="band dk"><div class="wrap">${kick('07', 'Integrated Growth Partner')}<h2>Tech ضمن منظومة Salt Plus</h2><p class="sub">وحدة مستقلة تجارياً، ومتصلة بالوحدات الأخرى ضمن منظومة نمو واحدة.</p><div class="t-units">${TECH_UNITS.map(([ar, en], i) => `<div${i === 3 ? ' class="on"' : ''}><b>${ar}</b><span>${en}</span></div>`).join('')}</div><p class="t-note">تدعم Tech الوحدات الأخرى بالأنظمة والأتمتة والذكاء الاصطناعي، وتحتفظ باستقلالها التجاري وخدماتها للعملاء الخارجيين.</p></div></section>
<section class="band gr cta-band"><div class="wrap">${kick('', "LET'S BUILD YOUR NEXT SOLUTION")}<h2>لنبنِ حلّك التقني القادم</h2><p>حدّثنا عن فكرتك أو التحدي الذي تواجهه، ونحدد معاً الخطوة المناسبة.</p><div class="t-actions"><a class="btn lite" href="https://wa.me/966507808098" rel="noopener">تواصل عبر واتساب</a><a class="btn ghost" href="mailto:support@saltplus.co">support@saltplus.co</a></div></div></section>
</main>${ftr}${trackJs}</body></html>`);

// ---------- Invoices (/bill/) ----------
// Invoices are never indexed and never listed: each lives only at its unguessable ID URL.
const INV_DIR = 'content/invoices';
const CUR = { EGP: 'جنيه مصري', SAR: 'ريال سعودي', USD: 'دولار أمريكي', EUR: 'يورو', AED: 'درهم إماراتي', KWD: 'دينار كويتي' };
const INV_STATUS = { due: ['مستحقة', '#d4a94e'], paid: ['مدفوعة', '#35c184'], canceled: ['ملغاة', '#8a8f8c'] };
const money = (n, c) => `${Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${CUR[c] || c}`;
const invoices = fs.existsSync(INV_DIR) ? fs.readdirSync(INV_DIR).filter((f) => f.endsWith('.md')).map((f) => {
  const { data } = matter(fs.readFileSync(path.join(INV_DIR, f), 'utf8'));
  return { slug: f.replace(/\.md$/, ''), ...data, items: Array.isArray(data.items) ? data.items : [] };
}).filter((v) => !v.draft) : [];
const invCss = `<style>
body{margin:0;background:#060c08;color:#f5f1e9;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;line-height:1.9;font-size:17px;-webkit-font-smoothing:antialiased}
.iv-wrap{max-width:820px;margin:0 auto;padding:clamp(24px,5vw,56px) 20px}
.iv-card{background:#f5f1e9;color:#060c08;border-radius:20px;overflow:hidden}
.iv-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:34px clamp(22px,5vw,44px);border-bottom:2px solid #060c08}
.iv-head img{height:44px;width:auto}
.iv-head h1{margin:6px 0 0;font-size:30px}
.iv-meta{text-align:end;font-size:14.5px;color:rgba(6,12,8,.65)}
.iv-badge{display:inline-block;font-weight:700;font-size:13.5px;border-radius:999px;padding:4px 14px;margin-top:8px}
.iv-parties{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:26px clamp(22px,5vw,44px)}
.iv-parties h2{font-size:13px;letter-spacing:.12em;color:#007948;margin:0 0 8px;text-transform:uppercase}
.iv-parties p{margin:0;font-size:15.5px;color:rgba(6,12,8,.8)}
.iv-parties b{color:#060c08}
table.iv-items{width:calc(100% - 2*clamp(22px,5vw,44px));margin:0 clamp(22px,5vw,44px);border-collapse:collapse}
.iv-items th{background:#060c08;color:#f5f1e9;font-size:14px;padding:12px 14px;text-align:start}
.iv-items th:last-child,.iv-items td:last-child{text-align:end}
.iv-items td{padding:12px 14px;border-bottom:1px solid rgba(6,12,8,.14);font-size:15.5px}
.iv-totals{margin:22px clamp(22px,5vw,44px) 0;padding-bottom:8px;display:grid;gap:6px;justify-items:end}
.iv-totals .row{display:flex;gap:26px;font-size:15.5px;color:rgba(6,12,8,.75)}
.iv-totals .grand{margin-top:8px;background:#007948;color:#f5f1e9;border-radius:12px;padding:12px 22px;font-size:20px;font-weight:700;display:flex;gap:26px}
.iv-notes{margin:18px clamp(22px,5vw,44px) 0;padding:14px 18px;border-inline-start:4px solid #007948;background:rgba(0,121,72,.07);font-size:15px;color:rgba(6,12,8,.78)}
.iv-foot{padding:26px clamp(22px,5vw,44px) 34px;text-align:center;font-size:14px;color:rgba(6,12,8,.6)}
.iv-actions{display:flex;gap:12px;justify-content:center;margin:26px 0 8px}
.iv-btn{background:#007948;color:#f5f1e9;border:1px solid #007948;border-radius:999px;padding:11px 26px;font-family:inherit;font-size:15.5px;font-weight:700;cursor:pointer;text-decoration:none;display:inline-block}
.iv-btn.ghost{background:transparent;color:#f5f1e9;border-color:rgba(245,241,232,.4)}
@media(max-width:640px){.iv-parties{grid-template-columns:1fr}.iv-head{flex-direction:column}}
@media print{body{background:#fff}.iv-actions{display:none}.iv-card{border-radius:0}}
</style>`;
for (const v of invoices) {
  const sub = v.items.reduce((a, it) => a + Number(it.amount || 0), 0);
  const disc = Number(v.discount || 0);
  const tax = Math.max(0, sub - disc) * (Number(v.tax || 0) / 100);
  const total = sub - disc + tax;
  const [stLabel, stColor] = INV_STATUS[v.status] || INV_STATUS.due;
  const fdate = (d) => d ? new Date(d).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '';
  w(`bill/${v.slug}/index.html`, `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>فاتورة ضريبية ${esc(v.number || v.slug)} | ${NAME}</title>
<meta name="description" content="فاتورة ضريبية صادرة من ${NAME}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="/logo.png">${invCss}</head>
<body><div class="iv-wrap"><div class="iv-card">
<div class="iv-head"><div><img src="/logo.png" alt="${NAME}"><h1>فاتورة ضريبية</h1></div><div class="iv-meta"><div>رقم الفاتورة: <b dir="ltr">${esc(v.number || v.slug)}</b></div><div>التاريخ: ${fdate(v.date)}</div>${v.due ? `<div>تاريخ الاستحقاق: ${fdate(v.due)}</div>` : ''}<br><span class="iv-badge" style="background:${stColor}22;color:${stColor};border:1px solid ${stColor}">${stLabel}</span></div></div>
<div class="iv-parties"><div><h2>من</h2><p><b>${NAME} — سولت بلس</b><br>support@saltplus.co<br>واتساب: <span dir="ltr">+966 50 780 8098</span><br>المملكة العربية السعودية — جدة${v.seller_vat ? `<br>الرقم الضريبي: <b dir="ltr">${esc(v.seller_vat)}</b>` : ''}</p></div><div><h2>إلى</h2><p><b>${esc(v.client || '')}</b>${v.client_org ? `<br>${esc(v.client_org)}` : ''}${v.client_vat ? `<br>الرقم الضريبي: <b dir="ltr">${esc(v.client_vat)}</b>` : ''}</p></div></div>
<table class="iv-items"><thead><tr><th>البيان</th><th>المبلغ</th></tr></thead><tbody>${v.items.map((it) => `<tr><td>${esc(it.description || '')}</td><td dir="ltr">${money(it.amount, v.currency)}</td></tr>`).join('')}</tbody></table>
<div class="iv-totals"><div class="row"><span>المجموع الفرعي</span><b dir="ltr">${money(sub, v.currency)}</b></div>${disc ? `<div class="row"><span>الخصم</span><b dir="ltr">-${money(disc, v.currency)}</b></div>` : ''}${v.tax ? `<div class="row"><span>ضريبة القيمة المضافة (${Number(v.tax)}%)</span><b dir="ltr">${money(tax, v.currency)}</b></div>` : ''}<div class="grand"><span>الإجمالي</span><span dir="ltr">${money(total, v.currency)}</span></div></div>
${v.notes ? `<div class="iv-notes">${esc(v.notes)}</div>` : ''}
<div class="iv-foot">شكراً لتعاملكم مع ${NAME} — للاستفسار عن هذه الفاتورة: support@saltplus.co</div>
</div><div class="iv-actions"><button class="iv-btn" id="dlBtn" onclick="dlPdf()">تحميل PDF</button><button class="iv-btn" onclick="window.print()">طباعة</button><a class="iv-btn ghost" href="/bill/">فاتورة أخرى</a></div></div>
<script>
function dlPdf(){var b=document.getElementById('dlBtn');var old=b.textContent;b.textContent='جارٍ تجهيز الملف…';b.disabled=true;
function done(){b.textContent=old;b.disabled=false}
function fail(){b.textContent='تعذّر التحميل — استخدم زر الطباعة';b.disabled=false}
var LIBS=[['https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'],['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js']];
function load(p){return new Promise(function(res,rej){var s=document.createElement('script');s.src=p[0];s.onload=res;s.onerror=function(){var s2=document.createElement('script');s2.src=p[1];s2.onload=res;s2.onerror=rej;document.head.appendChild(s2)};document.head.appendChild(s)})}
function run(){try{
  var W=794;
  var holder=document.createElement('div');
  holder.style.cssText='position:fixed;left:-10000px;top:0;width:'+W+'px;background:#060c08;padding:0;margin:0';
  var clone=document.querySelector('.iv-card').cloneNode(true);
  clone.style.width=W+'px';clone.style.maxWidth=W+'px';clone.style.margin='0';clone.style.borderRadius='0';
  holder.appendChild(clone);document.body.appendChild(holder);
  html2canvas(holder,{scale:2,useCORS:true,backgroundColor:'#060c08',width:W,windowWidth:W+40,scrollX:0,scrollY:0}).then(function(canvas){
    document.body.removeChild(holder);
    var pdf=new jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait'});
    var M=10,imgW=190,pxPerMm=canvas.width/imgW,pagePx=Math.floor((297-2*M)*pxPerMm);
    var pages=Math.ceil(canvas.height/pagePx);
    for(var i=0;i<pages;i++){
      var h=Math.min(pagePx,canvas.height-i*pagePx);
      var c2=document.createElement('canvas');c2.width=canvas.width;c2.height=h;
      c2.getContext('2d').drawImage(canvas,0,i*pagePx,canvas.width,h,0,0,canvas.width,h);
      if(i>0)pdf.addPage();
      pdf.addImage(c2.toDataURL('image/jpeg',0.95),'JPEG',M,M,imgW,h/pxPerMm);
    }
    pdf.save('فاتورة-${esc(v.number || v.slug)}.pdf');done();
  }).catch(function(e){if(holder.parentNode)document.body.removeChild(holder);fail()});
}catch(_){fail()}}
if(window.html2canvas&&window.jspdf){run()}else{Promise.all([load(LIBS[0]),load(LIBS[1])]).then(run).catch(fail)}}
</script></body></html>`);
}
w('bill/index.html', `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>الفواتير | ${NAME}</title>
<meta name="description" content="عرض فاتورة صادرة من ${NAME} برقمها.">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="/logo.png">${invCss}<style>
.bill-gate{min-height:70vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px}
.bill-gate img{height:52px;margin-bottom:18px}
.bill-gate h1{font-size:34px;margin:0}
.bill-gate p{color:rgba(245,241,232,.65);margin:6px 0 22px}
.bill-form{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.bill-form input{background:rgba(245,241,232,.06);border:1px solid rgba(245,241,232,.25);border-radius:999px;color:#f5f1e9;font-family:inherit;font-size:17px;padding:12px 22px;min-width:240px;text-align:center;direction:ltr}
.bill-form input:focus{outline:2px solid #35c184}
.bill-err{color:#e8965e;min-height:28px;margin:12px 0 0;font-size:15px}
</style></head>
<body><div class="iv-wrap"><div class="bill-gate"><img src="/logo.png" alt="${NAME}"><h1>الفواتير</h1><p>أدخل معرّف الفاتورة (Billing ID) لعرضها.</p>
<form class="bill-form" onsubmit="return go(event)"><input id="bid" autocomplete="off" placeholder="SP-XXXX" aria-label="معرّف الفاتورة"><button class="iv-btn" type="submit">عرض الفاتورة</button></form>
<p class="bill-err" id="err" role="alert"></p><p style="margin-top:26px"><a href="/" style="color:#35c184">← العودة للرئيسية</a></p></div></div>
<script>
async function go(e){e.preventDefault();var id=document.getElementById('bid').value.trim().toLowerCase().replace(/[^a-z0-9-]/g,'');var err=document.getElementById('err');if(!id){err.textContent='اكتب معرّف الفاتورة أولاً.';return false}err.textContent='جارٍ البحث…';try{var r=await fetch('/bill/'+id+'/',{method:'GET'});if(r.ok){location.href='/bill/'+id+'/';return false}}catch(_){}err.textContent='لم يتم العثور على فاتورة بهذا المعرّف. تأكد من الرقم وحاول مجدداً.';return false}
</script></body></html>`);

// ---------- Discovery files ----------
const live = posts.filter((p) => !p.draft);
const urls = [{ u: '/', d: new Date() }, { u: '/tech/', d: new Date() }, { u: '/blog/', d: live[0]?.date || new Date() }, ...live.map((p) => ({ u: `/blog/${p.slug}/`, d: p.date }))];
w('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((x) => `<url><loc>${SITE}${x.u}</loc><lastmod>${iso(x.d)}</lastmod></url>`).join('')}</urlset>`);
w('rss.xml', `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>مدونة ${NAME}</title><link>${SITE}/blog/</link><description>${esc(DESC_HOME)}</description><language>ar</language>${live.map((p) => `<item><title>${esc(p.title)}</title><link>${SITE}/blog/${p.slug}/</link><guid>${SITE}/blog/${p.slug}/</guid><pubDate>${p.date.toUTCString()}</pubDate><description>${esc(p.desc)}</description></item>`).join('')}</channel></rss>`);
w('robots.txt', NOINDEX ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /bill/\n\n# AI search and answer crawlers are allowed deliberately.\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: ChatGPT-User\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
w('llms.txt', `# ${NAME}\n\n> ${NAME} (سولت بلس) is an integrated growth partner for businesses across eight markets: Egypt, Saudi Arabia, Jordan, Kuwait, Germany, the United States, Libya, and the United Arab Emirates. It combines business strategy, data analysis, marketing and technology across four areas: restaurants and hospitality, business and e-commerce, influencers, and technology.\n\n## Pages\n- [Home](${SITE}/): services, markets and collaboration models\n- [Tech](${SITE}/tech/): technology unit: software development, AI solutions, automation, digital platforms and digital transformation\n- [Blog](${SITE}/blog/): articles on business growth, marketing and technology\n\n## Contact\n- Email: support@saltplus.co\n- WhatsApp: https://wa.me/966507808098\n- Address: Jeddah, Saudi Arabia (Al Zahra district, building 46)\n\n## Posts\n${live.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}/): ${p.desc}`).join('\n')}\n`);
console.log('built', posts.length, 'posts (drafts shown:', PREVIEW, ')');
