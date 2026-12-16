# learnchess

A small chess engine that taught itself chess by self-play. This page lets you play it in the browser; nothing runs on a server.

**Update the engine:** replace `champion.bin` (keep the name; drag and drop on GitHub works). Players get it on their next reload.

**Rebuild `engine.wasm`:** only needed after changes to the network shape or the search code. Run `./make_site.sh` in the main learnchess project; it rebuilds `engine.wasm` and copies the current `champion.bin` here.

Pieces by Colin Burnett, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces).
