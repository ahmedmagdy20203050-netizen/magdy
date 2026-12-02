# Salt Plus site (home + blog + /admin)
- Build: `npm install && npm run build` (output in dist/). Netlify settings are in netlify.toml.
- Env vars (Netlify): SITE_URL (canonical origin), NOINDEX=1 for test domains, GA4_ID optional.
- Articles: content/blog/*.md (edited from /admin by Sveltia CMS). draft: true articles are not published.
- /admin/config.yml: repo is set to ahmedmagdy20203050-netizen/magdy (branch main).
