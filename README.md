# Lemon Games 🍋

Lemon Games is a GitHub Pages browser-game site.

Live site: https://dbosek31-svg.github.io/LemonGames/

## Games

- Snow Rider 3D
- Crazy Cattle 3D
- Retro Bowl
- Monkey Mart
- Level Devil
- Hills of Steel
- Geometry Game
- Geometry Dash World
- Geometry Dash Lite
- Geometry Dash Spam
- Drive Mad
- Disaster Arena
- Subway Surfers
- Temple Run 2

Each game opens from a local page at `./games/<game-id>/` inside the built-in Lemon Games player. The player has no Open Game/new-tab control. Sandboxed frames prevent embedded games from navigating the Lemon Games page or opening popups.

## Add a game

1. Add its page at `games/<game-id>/index.html`.
2. Keep supporting files in that game folder.
3. Add a matching item to the `games` array in the root `index.html`.
4. Set its URL to `./games/<game-id>/`.
5. Verify it runs in the built-in player without opening tabs or navigating away.

Names and trademarks belong to their respective owners. See `THIRD_PARTY_NOTICES.md`.
