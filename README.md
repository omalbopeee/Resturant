# TapX Smart Menu

React + TypeScript + Vite + Tailwind restaurant menu demo.

## Run

npm install
npm run dev

Build: npm run build

Routes: /menu/demo and /admin/demo. The root opens the guest menu.

Fictional Cinnamon Coast Kitchen menu with 17 dishes. Shared localStorage persists menu items, categories, specials, restaurant details and guest links. Email/OTP login UI is provided with an external authentication API contract. No backend, orders, checkout or payments. Reset is available in the dashboard. Data belongs to the current browser; separate visitors do not share changes. Scheduled specials use Asia/Colombo (+05:30). Photos use Unsplash with a local SVG fallback.

## GitHub deployment

Push to main and enable GitHub Pages with GitHub Actions as the source. The included workflow builds and deploys automatically. The repository name is detected in CI for the asset base path. GitHub Pages uses 404.html for client routes; a direct deep-link can return HTTP 404 while rendering the app.


## Owner login

Dashboard access requires a valid external API session. See [AUTH_INTEGRATION.md](AUTH_INTEGRATION.md) and .env.example for manual website integration. Login stays unavailable until the API is configured. Guest menus remain public.

