# Lemon Games 🍋

Live site: https://dbosek31-svg.github.io/LemonGames/

## Public game library

The built-in public catalog contains only:

- Temple Run 2
- Snow Rider 3D
- Retro Bowl
- Crazy Cattle 3D

The order is shuffled when the games page loads. There is no single featured-game banner. Other game source folders and assets remain in the repository, but they are not listed in the public catalog.

Crazy Cattle 3D is currently embedded from its hosted HTML5 page; it is not stored in this repository.

## Admin panel

Open `admin.html` from the live site and sign in. The Add Game form publishes a self-contained HTML game and its thumbnail to shared Cloudflare storage and adds it to the shared game catalog. Once published, it appears for all visitors, not only the admin's browser.

The admin dashboard also lists published custom games and shows site-wide online visitor activity. Admin authentication is checked by the server; the password and session credentials are not stored in the page source.

Uploads currently support one self-contained HTML file (up to 3 MB) and one PNG, JPG, WEBP, or GIF thumbnail (up to 2 MB). Games that rely on separate folders or asset files must be packaged into a self-contained HTML file before upload.

## Backend

The public game catalog and uploads use a Cloudflare Worker API backed by D1 and Workers KV. The frontend is hosted on GitHub Pages. The API restricts browser requests to the Lemon Games site origin, validates uploaded HTML and image files, and requires an authenticated admin session for management endpoints.

See `THIRD_PARTY_NOTICES.md` for imported game licensing and attribution.
