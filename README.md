# Lemon Games 🍋

Live site: https://dbosek31-svg.github.io/LemonGames/

## Games

The public catalog keeps Temple Run 2, Snow Rider 3D, and Retro Bowl, and adds 15 different standalone browser games: Lunar Lander, Typing Racer, Fishing Frenzy, Dance Arrows, Flags Quiz, Color Flood, Pixel Painter, Etch A Sketch, Neon Pinball, Train Switcher, Tangram Puzzle, Jigsaw Lite, Shadow Guess, Symbol Match, and Ice Breaker.

The imported HTML games are stored under `games/<id>/`; shared scripts and styles are stored locally in `games/assets/`. These pages open inside the Lemon Games player instead of redirecting the main page to a different game portal.

**Crazy Cattle 3D was not in the existing Lemon Games repository when this update was checked.** No Crazy Cattle files were deleted or replaced. The available compiled build was not imported because it includes very large engine binaries and did not provide a clear redistribution license.

## Admin panel

Open `admin.html` and enter `12345`. The panel can add a single-file HTML game and thumbnail to this browser's IndexedDB, list local additions, and delete them. These uploads only appear in the same browser profile; they do not publish to all visitors.

The password check is client-side and is not secure authentication. Do not put passwords, tokens, or API keys in this static page.

## Visitor activity

The admin panel shows online/offline tabs recorded in the same browser profile. It is not a global visitor counter. Global presence needs a shared backend.

See `THIRD_PARTY_NOTICES.md` for imported game licensing and attribution.
