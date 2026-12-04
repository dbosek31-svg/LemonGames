# Lemon Games 🍋

Lemon Games is a static browser-game website hosted on Cloudflare Pages.

**The game library is currently empty by design.** The existing game files have been cleared so you can add games yourself through GitHub's website without downloading ZIP files.

## Live website

https://lemon-games.pages.dev/

The `main` branch publishes automatically to Cloudflare Pages.

## Add a game without downloading it

1. Find a GitHub project whose license allows redistribution. Keep the required license and attribution.
2. Open its `index.html` on GitHub and click **Raw**.
3. Copy the source from the browser.
4. In this repository, click **Add file → Create new file**.
5. Enter `games/game-name/index.html`, paste the source, and commit.
6. Repeat for every required CSS, JavaScript, image, audio, font, or other asset file, preserving each file's relative folder path.
7. Open this repository's root `index.html`, find `const games = [`, and add the game to the array.
8. Set the catalog `id` to `game-name` and `url` to `./games/game-name/`. Add a matching cover path under `./covers/`.
9. Wait for Cloudflare Pages to publish the commit, then test the game on the live site.

The `games/README.md` file is also a quick reminder of these steps.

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

The `id`, directory name, cover file, and local URL must match. Separate each entry with a comma.

## Existing website features

- Search and category filters
- A–Z and recently played sorting
- Favorites and recently played games saved on the device
- Full-size in-page player with reload and fullscreen controls
- Responsive desktop and mobile layout
- Locally hosted SVG cover artwork
- Web app manifest and service-worker caching for repeat visits

## Credits and licenses

The site and its original cover art are maintained in this repository under the project license. New game source, artwork, and bundled libraries must retain their own licenses and attribution notices. Names and trademarks remain with their respective owners.
