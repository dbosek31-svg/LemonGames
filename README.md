# Lemon Games 🍋

Lemon Games is a static browser-game website hosted on GitHub Pages.

## Live website

https://dbosek31-svg.github.io/LemonGames/

The `main` branch publishes through GitHub Pages.

## Current catalog

The website currently features **11 games**, all launched from local files inside the Lemon Games site:

- Snow Rider 3D
- Drive Mad
- Subway Surfers
- Monkey Mart
- Air Hockey
- Bowling
- Mini Golf
- Chess
- Rabbit Run
- Box Runner
- Penalty Kick

The first four are self-contained local arcade games built for this collection. Their gameplay pages do not embed an outside game portal. The remaining games are self-hosted HTML/CSS/JavaScript projects with their supporting files stored in this repository.

## Website features

- Search and sorting
- Favorites and recently played games saved on the device
- Responsive desktop and mobile layout
- A custom thumbnail for every game
- Local game pages launched in the Lemon Games player
- Web app manifest and service-worker caching

## Adding a game

1. Check that the game project's license permits reuse and redistribution.
2. Keep required source credits and license notices.
3. Put the complete HTML game and every required asset in its own folder under `games/`.
4. Add a catalogue entry to the `games` array in the root `index.html`.
5. Use a local relative URL such as `./games/game-name/`.
6. Add a matching cover illustration in `makeGameCover()`.
7. Test the game page and all of its local dependencies before adding it to the catalogue.

Do not add external game-portal redirects or third-party game iframes to the catalogue.

## Credits and licenses

The site and original local game pages are maintained in this repository. Existing third-party game source, artwork, and bundled libraries retain their own notices in `THIRD_PARTY_NOTICES.md`. Names and trademarks remain with their respective owners.
