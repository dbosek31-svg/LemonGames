# Lemon Games 🍋

A polished, responsive browser-game hub. Built as a static site so it can run on GitHub Pages or another static host.

## Play

After GitHub Pages is enabled, the site will be available at:

https://dbosek31-svg.github.io/LemonGames/

## Games

- **SnowAnsher** — 3D snowboarding game from [anshlabs716/snowansher](https://github.com/anshlabs716/snowansher). The bundled single-file version is distributed under Apache License 2.0. Three.js is also included under its MIT license; see the game folder's notices.
- **Turbo Drift** — original Lemon Games arcade racer.
- **Skybound** — original Lemon Games platformer.
- **Rabbit Run** — from [viveknaskar/rabbit-game](https://github.com/viveknaskar/rabbit-game), distributed under MIT. The original copyright and license are preserved in its folder.

## Local preview

Open `index.html` in a browser. For best results, use a local static server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publishing with GitHub Pages

The repository includes a Pages workflow. In GitHub, open **Settings → Pages**, choose **GitHub Actions** as the build and deployment source, then push to `main`. The workflow will publish the site.

## Licensing

The root MIT license applies to original Lemon Games website code. Third-party games keep their own licenses and attributions in their respective folders. Do not treat the root license as replacing those separate notices.
