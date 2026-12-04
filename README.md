# Lemon Games 🍋

A searchable browser-game portal with 15 playable HTML5 games, custom cover art, category filters, favorites, and a built-in player.

## Open and play

- Homepage: `index.html`
- Player: `play.html?game=slope`
- Each game is stored at `games/<game-id>/index.html`.

Once GitHub Pages is enabled, use:

https://dbosek31-svg.github.io/LemonGames/

Choose any game card. It opens inside Lemon Games with restart and fullscreen controls.

## Included games

1. Slope
2. Geometry Dash
3. Run 3
4. Doodle Jump
5. Crossy Road
6. PolyTrack
7. Helix Jump
8. Pac-Man
9. Tetris
10. Flappy Bird
11. Slither
12. Breakout
13. Stack
14. Connect Four
15. Sudoku

These are community-made browser versions from the MIT-licensed [Arcadia project](https://github.com/JeffreyHamilton6399/arcadia), not the official commercial releases of the original games. The original MIT notice is preserved in `third-party/arcadia/LICENSE`.

The Lemon Games homepage, player shell, and cover art are original project files. The root MIT license applies to those files; see third-party notices for included code.

## Local preview

Run a static server from this folder:

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Publish with GitHub Pages

Open **Settings → Pages** in this repository and choose **GitHub Actions** as the build and deployment source. The included workflow then publishes the site.

After publishing, the site URL is:

https://dbosek31-svg.github.io/LemonGames/
