# Lemon Games 🍋

Lemon Games is a static browser-game website hosted on Cloudflare Pages.

## Live website

https://lemon-games.pages.dev/

The `main` branch publishes automatically to Cloudflare Pages.

## Current catalog

- **Snow Rider 3D** — Racing. The card opens the official developer's game page at [gamebiz.com/game/snow-rider-3d](https://gamebiz.com/game/snow-rider-3d). The game itself is hosted by its developer, not copied into this repository.

## Add a self-hosted game without downloading it

1. Find a GitHub project whose license allows redistribution. Keep the required license and attribution.
2. Open its `index.html` on GitHub and click **Raw**.
3. Copy the source from the browser.
4. In this repository, click **Add file → Create new file**.
5. Enter `games/game-name/index.html`, paste the source, and commit.
6. Repeat for every required CSS, JavaScript, image, audio, font, or other asset file, preserving each file's relative folder path.
7. Open this repository's root `index.html`, find `const games = [`, and add the game to the array.
8. Set the catalog `id` to `game-name` and `url` to `./games/game-name/`. Add a matching cover path under `./covers/`.
9. Wait for the site to publish, then test the game.

The `games/README.md` file is a quick reminder of these steps.

## Catalog entry format

```js
{
  id: "game-name",
  name: "Game Name",
  category: "Arcade",
  emoji: "🎮",
  description: "A short description of the game.",
  image: "./covers/game-name.svg",
  url: "./games/game-name/"
}
```

For an official game that remains hosted by its creator, use an external link instead of copying its code, and set `external: true`. External entries open in a new tab.

The `id`, directory name, cover file, and local URL must match for self-hosted games. Separate each entry with a comma.

## Website features

- Search and category filters
- A–Z and recently played sorting
- Favorites and recently played games saved on the device
- Responsive desktop and mobile layout
- Original SVG cover artwork
- Web app manifest and service-worker caching for repeat visits

## Credits and licenses

The site and its original cover art are maintained in this repository under the project license. New game source, artwork, and bundled libraries must retain their own licenses and attribution notices. Names and trademarks remain with their respective owners.
