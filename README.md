# history-shorts-engine

A reusable, permanently free pipeline for animated history Shorts (9:16, 60–90 s). It uses a three.js toon diorama with 2D cutout characters, a Kokoro offline voice, procedural sound effects and ffmpeg.

Status: Phase 1 (style lock). `proto/` holds the first prototypes:
- `v1.html`, `v2.html`: three.js scenes. `window.renderAt(t)` returns a JPEG frame.
- `render.mjs`: Playwright plus headless Chrome renders frames (`PAGE=v2.html node render.mjs outDir fps dur`).
- `say.py`: Kokoro TTS (model files from thewh1teagle/kokoro-onnx release model-files-v1.0).
- `sfx.py`: procedural sound effects and voice mix.

Setup: `npm i`, then `pip install kokoro-onnx soundfile scipy`. Serve the repo root with `python3 -m http.server 8123`.
