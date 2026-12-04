# Lemon Games 🍋

Lemon Games is a self-hosted browser arcade with ten playable games served directly from this repository.

## Live website

https://lemon-games.pages.dev/

The `main` branch publishes automatically to Cloudflare Pages.

## Games

- Bowling
- Crystal Match
- Gem Match
- Mini Golf
- Paddle Pop
- Rabbit Run
- Rush Hour
- Skybound
- Sokoban
- Water Sort

Every catalog entry launches a local `./games/<id>/` page. The player’s “Open game” action also stays on the Lemon Games domain; the catalog does not send players to unrelated game portals.

## Website features

- Search across titles, categories, and descriptions
- Category filters and A–Z / recently played sorting
- Favorites and recent games saved on the device
- Full-size in-page player with reload and fullscreen controls
- Custom, locally hosted SVG cover art for every game
- Responsive desktop and mobile layouts
- Installable web app manifest and service worker caching for repeat/offline visits

## Credits and licenses

Game source, artwork, and bundled libraries retain the licenses and attribution notices included with their files. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and the notices inside individual game folders. The project-wide license is MIT. Names and trademarks remain with their respective owners.
