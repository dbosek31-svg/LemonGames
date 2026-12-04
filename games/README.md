# Adding games to Lemon Games

This folder is intentionally empty so you can add your own games.

1. On GitHub, open the original game's HTML file and click **Raw**.
2. Copy the source from the browser (no file download required).
3. In this repository, choose **Add file → Create new file**.
4. Create `games/game-name/index.html` and paste the HTML.
5. Copy every required CSS, JavaScript, image, audio, and other asset file into the matching paths.
6. Check the original license and preserve attribution notices.
7. Open the root `index.html`, add the game to the `const games = [...]` catalog, and set its URL to `./games/game-name/`.
8. Commit and test the game on the live site.

Keep the folder name, catalog `id`, and local URL in sync.
