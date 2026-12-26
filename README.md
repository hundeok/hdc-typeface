# HDC Type System (Monorepo)

Single-source-of-truth modular typography architecture for **HDC Company** (`spec.json`).

## Completed Pillars
- **Pillar 1 (`packages/hdc-sans/` · v5.1)**: Core 2-axis Variable Font (`HDCTypeface[slnt,wght].ttf` / `.woff2`, `wght 300–700`, `slnt -12°–0°`) + 5 static instances + 6 UFO3 masters + `.designspace` + Fontspector 1.9.3 FAIL-0 patched (`usWinDescent=480`, `ulCodePageRange1`, `fontRevision=5.001`, GPOS `mark` anchors for Dutch `ÍJ́`/`íj́`, `Italic` fvar instances, `Default`/`Italic` STAT, single-line `nameID 13`).
- **Pillar 2 (`packages/hdc-hangul/` · v1.1)**: Geometric Hangul Display (`KS X 1001` 2,350 syllables + Jamo + Latin, `Light/Regular/Bold`) synchronized with `spec.json` (`usWinDescent=480`).
