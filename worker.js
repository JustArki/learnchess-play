// Runs the search off the page's thread. Replays the whole game each turn so repetition history survives.
let E, ini;
async function init(d) {
  E = (await WebAssembly.instantiate(d.wasm, {})).instance.exports;
  const p = E.memory.grow(Math.ceil(d.w.byteLength / 65536)) * 65536;
  new Uint8Array(E.memory.buffer).set(new Uint8Array(d.w), p);
  if (E.lc_init(p, d.w.byteLength) !== 0) throw new Error('the weights do not match this engine build');
}
onmessage = async ({ data: d }) => {
  try {
    if (d.wasm) { ini = init(d); return await ini; }
    await ini;
    E.new_game();
    for (const m of d.moves) E.do_move(m & 63, (m >> 6) & 63, m >> 12);
    postMessage({ gen: d.gen, move: E.engine_go(d.depth) });
  } catch (e) { postMessage({ error: String(e.message || e) }); }
};
