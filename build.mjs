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
const DESC_HOME = 'Salt Plus شريك نمو متكامل يجمع بين استراتيجية الأعمال وتحليل البيانات والتسويق والتقنية للمطاعم والأعمال والمؤثرين، في مصر والسعودية.';
const robotsMeta = NOINDEX ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow, max-image-preview:large">';
const gaTag = GA ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(GA)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(GA)}');</script>` : '';
const trackJs = `<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';var n=h.indexOf('wa.me')>-1?'whatsapp_click':h.indexOf('tel:')===0?'phone_click':h.indexOf('mailto:')===0?'email_click':'';if(n&&window.gtag)gtag('event',n,{link_url:h});});</script>`;

const orgLd = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': SITE + '/#organization', name: NAME,
  alternateName: 'سولت بلس', url: SITE + '/', logo: SITE + '/logo.png', slogan: 'Your Integrated Growth Partner',
  description: DESC_HOME, email: 'support@saltplus.co', telephone: '+966507808098',
  address: { '@type': 'PostalAddress', addressCountry: 'SA', addressLocality: 'جدة', streetAddress: 'حي الزهرة، مبنى رقم 46' },
  areaServed: ['SA', 'EG'],
};
const siteLd = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: NAME, inLanguage: 'ar', publisher: { '@id': SITE + '/#organization' } };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const head = ({ title, desc, p, type = 'website', extra = '' }) => `<meta charset="utf-8">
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
<meta property="og:image" content="${SITE}/logo.png"><meta name="twitter:card" content="summary">
<link rel="icon" href="/logo.png">
<link rel="alternate" type="application/rss+xml" title="${NAME}" href="/rss.xml">
${extra}${gaTag}`;

// ---------- Home ----------
const css = fs.readdirSync(path.join(OUT, 'assets')).filter((f) => f.endsWith('.css')).map((f) => `<link rel="stylesheet" href="/assets/${f}">`).join('');
const js = fs.readdirSync(path.join(OUT, 'assets')).filter((f) => f.startsWith('main') && f.endsWith('.js'))[0];
const CAPS = ['تطوير الأعمال واستراتيجيات النمو', 'تحليل البيانات وذكاء الأعمال', 'التسويق عبر المؤثرين وإدارة الحملات', 'إدارة وسائل التواصل والحملات الإعلانية', 'تطوير المنتجات والأسواق', 'حلول الذكاء الاصطناعي والأتمتة', 'الإنتاج الإعلامي'];
const ASK = [
  ['ما طبيعة عمل Salt Plus؟', 'Salt Plus شريك نمو متكامل يجمع بين استراتيجية الأعمال وتحليل البيانات والتسويق والتقنية، عبر أربعة مجالات: المطاعم والضيافة، الأعمال والتجارة الإلكترونية، المؤثرون، والتقنية.'],
  ['ما الأسواق التي تعملون بها؟', 'نعمل حالياً في مصر والمملكة العربية السعودية.'],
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
<p><a href="/blog/" style="color:#DBB367">المدونة</a></p></main>`;
w('index.html', `<!doctype html><html lang="ar" dir="rtl"><head>${head({ title: `${NAME} | ${TAGLINE}`, desc: DESC_HOME, p: '/' })}
${ld(orgLd)}${ld(siteLd)}${ld(faqLd)}${css}<style>html,body{background:#030a1c;margin:0}</style></head>
<body><div id="root">${fallback}</div><script type="module" src="/assets/${js}"></script>${trackJs}</body></html>`);

// ---------- Blog ----------
const posts = fs.readdirSync('content/blog').filter((f) => f.endsWith('.md')).map((f) => {
  const { data, content } = matter(fs.readFileSync(path.join('content/blog', f), 'utf8'));
  const slug = data.slug || f.replace(/\.md$/, '');
  const date = new Date(data.date);
  return { slug, title: data.title, desc: data.description || '', date, image: data.image || '', draft: !!data.draft, html: marked.parse(content), words: content.split(/\s+/).length };
}).filter((p) => PREVIEW || !p.draft).sort((a, b) => b.date - a.date);

const fmt = (d) => new Intl.DateTimeFormat('ar-EG', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d);
const iso = (d) => d.toISOString().slice(0, 10);
const fonts = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap" rel="stylesheet">';
const blogCss = `<style>
:root{--g:#DBB367;--bg:#030a1c;--ink:#eef1f6;--mut:#a9b3c4;--card:#0a1530;--line:#1b2a4d}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;line-height:1.9;font-size:18px}
a{color:var(--g)}header.site{display:flex;align-items:center;justify-content:space-between;padding:14px 24px;border-bottom:1px solid var(--line);position:sticky;top:0;background:rgba(3,10,28,.92);backdrop-filter:blur(8px)}
header.site img{height:44px;width:auto;display:block}header.site nav{display:flex;gap:22px}header.site nav a{color:var(--ink);text-decoration:none;padding:10px 0;min-height:44px;display:inline-flex;align-items:center}header.site nav a:hover,header.site nav a[aria-current]{color:var(--g)}
main{max-width:820px;margin:0 auto;padding:40px 20px 80px}h1{font-size:2rem;line-height:1.5;margin:.2em 0 .4em}h2{font-size:1.4rem;color:var(--g);margin-top:2em}
.meta{color:var(--mut);font-size:.9rem}.crumbs{font-size:.9rem;color:var(--mut)}.crumbs a{color:var(--mut)}
.card{display:block;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px;margin:16px 0;text-decoration:none;color:var(--ink)}.card:hover{border-color:var(--g)}.card h2{margin:.1em 0 .3em;font-size:1.25rem}.card p{margin:0;color:var(--mut)}
.cta{margin-top:48px;padding:26px;border:1px solid var(--g);border-radius:14px;background:var(--card)}.cta a.btn{display:inline-block;background:var(--g);color:#030a1c;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:10px;margin-top:8px}
footer.site{border-top:1px solid var(--line);padding:28px 20px;text-align:center;color:var(--mut);font-size:.9rem}
article img{max-width:100%;height:auto;border-radius:10px}
@media(max-width:600px){body{font-size:17px}h1{font-size:1.6rem}header.site nav{gap:14px}}
</style>`;
const hdr = (cur) => `<header class="site"><a href="/" aria-label="Salt Plus، الرئيسية"><img src="/logo.png" alt="Salt Plus" width="120" height="44"></a><nav aria-label="القائمة الرئيسية"><a href="/">الرئيسية</a><a href="/blog/"${cur ? ' aria-current="page"' : ''}>المدونة</a><a href="/#contact">تواصل معنا</a></nav></header>`;
const ftr = `<footer class="site"><p>${NAME} — ${TAGLINE}</p><p><a href="mailto:support@saltplus.co">support@saltplus.co</a> · <a href="https://wa.me/966507808098">واتساب</a></p></footer>`;
const cta = `<aside class="cta"><strong>هل تريد خطة نمو لمشروعك؟</strong><p>ابدأ بمحادثة عن هدفك أو التحدي الذي تواجهه.</p><a class="btn" href="https://wa.me/966507808098" rel="noopener">تواصل عبر واتساب</a></aside>`;

const blogLd = { '@context': 'https://schema.org', '@type': 'Blog', '@id': SITE + '/blog/#blog', url: SITE + '/blog/', name: `مدونة ${NAME}`, inLanguage: 'ar', publisher: { '@id': SITE + '/#organization' } };
w('blog/index.html', `<!doctype html><html lang="ar" dir="rtl"><head>${head({ title: `المدونة | ${NAME}`, desc: `مقالات من ${NAME} عن نمو الأعمال والمطاعم والتسويق عبر المؤثرين والتقنية.`, p: '/blog/', extra: fonts })}${ld(orgLd)}${ld(blogLd)}${ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'المدونة', item: SITE + '/blog/' }] })}${blogCss}</head>
<body>${hdr(true)}<main><nav class="crumbs" aria-label="مسار التصفح"><a href="/">الرئيسية</a> › المدونة</nav><h1>المدونة</h1><p class="meta">مقالات عن نمو الأعمال والتسويق والتقنية من فريق ${NAME}.</p>
${posts.length ? posts.map((p) => `<a class="card" href="/blog/${p.slug}/"><h2>${esc(p.title)}${p.draft ? ' (مسودة)' : ''}</h2><p>${esc(p.desc)}</p><span class="meta">${fmt(p.date)}</span></a>`).join('') : '<p>لا توجد مقالات منشورة بعد.</p>'}
${cta}</main>${ftr}${trackJs}</body></html>`);

for (const p of posts) {
  const url = `/blog/${p.slug}/`;
  const art = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.desc, inLanguage: 'ar', datePublished: iso(p.date), dateModified: iso(p.date), mainEntityOfPage: SITE + url, image: p.image ? SITE + p.image : SITE + '/logo.png', author: { '@type': 'Organization', name: NAME, '@id': SITE + '/#organization' }, publisher: { '@id': SITE + '/#organization' } };
  const bc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'الرئيسية', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'المدونة', item: SITE + '/blog/' }, { '@type': 'ListItem', position: 3, name: p.title, item: SITE + url }] };
  const others = posts.filter((o) => o.slug !== p.slug).slice(0, 3);
  w(`blog/${p.slug}/index.html`, `<!doctype html><html lang="ar" dir="rtl"><head>${head({ title: `${p.title} | ${NAME}`, desc: p.desc, p: url, type: 'article', extra: fonts + `<meta property="article:published_time" content="${iso(p.date)}">` })}${ld(art)}${ld(bc)}${blogCss}</head>
<body>${hdr(true)}<main><nav class="crumbs" aria-label="مسار التصفح"><a href="/">الرئيسية</a> › <a href="/blog/">المدونة</a> › ${esc(p.title)}</nav>
<article><h1>${esc(p.title)}${p.draft ? ' (مسودة معاينة)' : ''}</h1><p class="meta">بقلم فريق ${NAME} · <time datetime="${iso(p.date)}">${fmt(p.date)}</time></p>${p.html}</article>
${others.length ? `<section><h2>مقالات ذات صلة</h2>${others.map((o) => `<a class="card" href="/blog/${o.slug}/"><h2>${esc(o.title)}</h2><p>${esc(o.desc)}</p></a>`).join('')}</section>` : ''}${cta}</main>${ftr}${trackJs}</body></html>`);
}

// ---------- Discovery files ----------
const live = posts.filter((p) => !p.draft);
const urls = [{ u: '/', d: new Date() }, { u: '/blog/', d: live[0]?.date || new Date() }, ...live.map((p) => ({ u: `/blog/${p.slug}/`, d: p.date }))];
w('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((x) => `<url><loc>${SITE}${x.u}</loc><lastmod>${iso(x.d)}</lastmod></url>`).join('')}</urlset>`);
w('rss.xml', `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>مدونة ${NAME}</title><link>${SITE}/blog/</link><description>${esc(DESC_HOME)}</description><language>ar</language>${live.map((p) => `<item><title>${esc(p.title)}</title><link>${SITE}/blog/${p.slug}/</link><guid>${SITE}/blog/${p.slug}/</guid><pubDate>${p.date.toUTCString()}</pubDate><description>${esc(p.desc)}</description></item>`).join('')}</channel></rss>`);
w('robots.txt', NOINDEX ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nDisallow: /admin/\n\n# AI search and answer crawlers are allowed deliberately.\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: ChatGPT-User\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
w('llms.txt', `# ${NAME}\n\n> ${NAME} (سولت بلس) is an integrated growth partner for businesses in Egypt and Saudi Arabia. It combines business strategy, data analysis, marketing and technology across four areas: restaurants and hospitality, business and e-commerce, influencers, and technology.\n\n## Pages\n- [Home](${SITE}/): services, markets and collaboration models\n- [Blog](${SITE}/blog/): articles on business growth, marketing and technology\n\n## Contact\n- Email: support@saltplus.co\n- WhatsApp: https://wa.me/966507808098\n- Address: Jeddah, Saudi Arabia (Al Zahra district, building 46)\n\n## Posts\n${live.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}/): ${p.desc}`).join('\n')}\n`);
console.log('built', posts.length, 'posts (drafts shown:', PREVIEW, ')');
