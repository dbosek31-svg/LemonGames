# Lemon Games 🍋

A polished, mobile-friendly browser-game hub. No downloads or accounts required.

## Games

- **Skybound** — original platform adventure: explore floating islands and collect crystals.
- **Crystal Match** — original match-three gem puzzle.
- **Paddle Pop** — original brick-breaker arcade game.
- **Rabbit Run** — by [Vivek Naskar](https://github.com/viveknaskar/rabbit-game), included under its MIT license. See `games/rabbit-run/LICENSE`.

The original Lemon Games site and games are covered by the root MIT license. Third-party code keeps its own license in its game folder; the root license does not replace those notices.

## Local preview

Open `index.html` in a browser, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish

This repository includes a GitHub Pages workflow at `.github/workflows/pages.yml`. In GitHub, open **Settings → Pages**, choose **GitHub Actions** as the deployment source, then push to `main`.

When published, the expected URL is:

https://dbosek31-svg.github.io/LemonGames/
