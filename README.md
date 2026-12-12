# React + Vite

## Birthday page

`/happy-birthday-KayKay` is a hidden React route (`src/components/Birthday/`),
not linked anywhere and marked `noindex, nofollow`. It uses only local
SVG/CSS/JS (no fonts, CDNs or external requests). Like `/diary`, it needs the
server's SPA fallback to `index.html`, see `deploy/nginx.conf`
(`try_files $uri $uri/ /index.html;`).

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
