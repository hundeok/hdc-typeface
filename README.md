# HDC Type System (Monorepo)

Single-source-of-truth modular typography architecture for **HDC Company** (`spec.json`).

## Pillars
- **Pillar 1 (`packages/hdc-sans/`) — COMPLETED**: Core 2-axis Variable Font (`wght` 300–700, `slnt` -12°–0°, `31KB` WOFF2) + 5 static instances (`Light`, `Regular`, `Medium`, `SemiBold`, `Bold`) + 6 UFO3 masters + `.designspace` + GF Latin Core (399 glyphs) + optical kerning + live variable tester.
- **Pillar 2 (`packages/hdc-hangul/`) — Next**: Geometric Hangul Display engine aligned to `spec.json`.
- **Pillar 3 (`packages/hdc-mono/`) — Planned**: Coding monospace + geometric ligatures.
- **Pillar 4 (`packages/hdc-stencil/`) — Planned**: Automated stencil & inline outline derivations.
- **Pillar 5 (`packages/hdc-icons/`) — Planned**: 100+ matching stroke-weight SVG & webfont icons.

Drop each pillar's ZIP into the same root directory to assemble the complete HDC Type System without conflicts.
