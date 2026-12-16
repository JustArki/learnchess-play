# learnchess

A small chess engine that taught itself chess by self-play. This page lets you play it in the browser; nothing runs on a server.

**After training:** run `./make_site.sh` in the main learnchess project. It refreshes three files here: `champion.bin` (the engine's brain), `stats.json` (the Statistics page) and `engine.wasm` (the engine itself). Commit and push them, or drag them into GitHub's upload page. Players get them on their next reload.

Uploading only `champion.bin` also works, but the statistics will be out of date.

Pieces by Colin Burnett, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces).
