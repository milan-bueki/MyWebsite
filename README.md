# milanbueki.de

Personal portfolio website (React 19 + Vite + React Router), self-hosted on a
Raspberry Pi with NGINX behind a Cloudflare Tunnel.

## Local development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev        # dev server with HMR on http://localhost:5173
npm run lint       # ESLint
npm run build      # production build into dist/
npm run preview    # serve dist/ on http://localhost:4173 (with SPA fallback)
```

## Project structure

```
src/
  main.jsx, App.jsx, index.css   entry point, routes, global base styles
  components/<Name>/             one folder per component (JSX + CSS)
public/                          copied 1:1 into dist/ (images, Tagebuch.html)
deploy/nginx.conf                NGINX site config for the Raspberry Pi
private/                         git-ignored, never published (CV)
```

All component CSS is global (plain CSS, no modules), so class names are
prefixed per component (`header-`, `quiz-`, `diary-`, ...).

## Routes

| Path                     | Page                                           |
| ------------------------ | ---------------------------------------------- |
| `/`                      | Home (hero, latest project, projects, contact) |
| `/projects`              | Project overview                               |
| `/projects/portfolio`    | Project: this website                          |
| `/projects/quiz`         | Project: cryptic quiz                          |
| `/projects/qmunicate`    | Project: QMunicate website                     |
| `/diary`                 | Quiz/riddle page (lazy-loaded, includes KaTeX) |
| `/wetter`                | Embedded external weather page                 |
| `/happy-birthday-KayKay` | Hidden birthday page (see below)               |

### SPA fallback (important)

Routing happens in the browser (`BrowserRouter`). The server only has
`index.html`, so every non-file path must fall back to it, otherwise a direct
call or a reload of e.g. `/diary` returns 404. `deploy/nginx.conf` does this:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

`vite dev` and `vite preview` do the same automatically.

### Birthday page

`/happy-birthday-KayKay` (`src/components/Birthday/`) is not linked anywhere
and marked `noindex, nofollow`. It uses only local SVG/CSS/JS: no web fonts,
CDNs or external requests, so it works from China. Keep it that way.

External connections elsewhere: `/diary` loads Google Fonts, `/wetter` embeds
an external page, the contact form posts to Formspree.

## Deployment

1. `npm run build`
2. Copy the contents of `dist/` to the web root on the Pi
   (`root` in `deploy/nginx.conf`, e.g. `/var/www/milanbueki.de`).
3. Install/update the NGINX config once:
   `sudo cp deploy/nginx.conf /etc/nginx/sites-available/milanbueki.de`,
   symlink it into `sites-enabled/`, then `sudo nginx -t && sudo systemctl reload nginx`.

`index.html` is served with `no-cache`, hashed files in `/assets/` are cached
for a year.

## Privacy

The CV must not be published. It lives in `private/` (git-ignored, together
with `*CV*.pdf`), and NGINX returns 404 for `/CV_*.pdf`. Never put it into
`public/`: everything there ends up in `dist/` and on the server.
