# Lemon Games 🍋

Live site: https://dbosek31-svg.github.io/LemonGames/

## Public game library

The public catalog includes browser games hosted locally and clearly labelled fan-made alternatives.

- Drive Mad (Fan Version): a self-hosted hill-driving game inspired by the original
- Subway Runner: a self-hosted endless runner inspired by the subway-runner genre
- FableDevil: a separate MIT-licensed trap platformer fan game
- Infinite Craft (Fan Game): a Nova Craft element-combination project pinned to a fixed source revision

Monkey Mart is temporarily hidden from the public catalog while its game source is repaired. The existing EaglercraftX entry has not been replaced with additional client builds.

## Admin panel

Open `admin.html` from the live site and sign in. The Add Game form publishes a self-contained HTML game and its thumbnail to shared Cloudflare storage and adds it to the shared game catalog. Once published, it appears for all visitors, not only the admin's browser.

The admin dashboard also lists published custom games and shows site-wide online visitor activity. Admin authentication is checked by the server; the password and session credentials are not stored in the page source.

Uploads currently support one self-contained HTML file (up to 3 MB) and one PNG, JPG, WEBP, or GIF thumbnail (up to 2 MB). Games that rely on separate folders or asset files must be packaged into a self-contained HTML file before upload.

## Backend

The public game catalog and uploads use a Cloudflare Worker API backed by D1 and Workers KV. The frontend is hosted on GitHub Pages. The API restricts browser requests to the Lemon Games site origin, validates uploaded HTML and image files, and requires an authenticated admin session for management endpoints.

See `THIRD_PARTY_NOTICES.md` for imported game licensing and attribution. Google image-search thumbnail sources are listed in `THUMBNAIL_SOURCES.md`.


The Drive Mad-style and Subway Runner games run from local Lemon Games HTML files and do not require a third-party game-site iframe. FableDevil's source license is included in its game folder.


### Network moderation

The admin panel can block and unblock visitor network addresses. The Worker stores a one-way SHA-256 fingerprint of the public IP reported by Cloudflare; it does not store the raw address or a Chromebook hardware identifier. Blocking a shared network may affect multiple people, and IP addresses can change. Because the public site itself is served as static GitHub Pages content, this is a best-effort browser/API gate, not an unbypassable network firewall. Move the public site behind a server or Cloudflare proxy for authoritative enforcement.
