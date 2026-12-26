# HDC Type System — Complete 5-Pillar Monorepo (v1.0)

Single-source-of-truth (`spec.json`) modular geometric typography & icon architecture for **HDC Company** (`https://hdchq.com`).
Constructed strictly from vertical stems, sharp 45°/62°/33° diagonals, and diamond counters with **zero circular curves**.

## Quick Start
- Open **`studio.html`** in any modern browser to interactively test all 5 pillars (2-axis variable sliders, Hangul, Mono ligatures, Stencil/Inline, and searchable 108 SVG icons).
- Import **`hdc-type-system.css`** to load the entire font & icon system from a single stylesheet.

## 5-Pillar Architecture

| Pillar | Package | Version | Highlights |
| :--- | :--- | :--- | :--- |
| **Pillar 1** | `packages/hdc-sans/` | `v5.2` | 2-axis Variable Font (`HDCTypeface[slnt,wght].ttf`/`.woff2`, `wght 300–700`, `slnt -12°–0°`) + 5 Statics + 6 UFO3 Masters + GF Latin Core (399 glyphs) + 1,617 optical kerning pairs + `mark` anchors + **Fontspector 1.9.3 Technical FAIL 0** (`STAT slnt=-12` patched to `Oblique`) |
| **Pillar 2** | `packages/hdc-hangul/` | `v1.1` | Combinatorial Geometric Hangul Display (KS X 1001 2,350 syllables + Jamo + Latin, `Light/Regular/Bold`) |
| **Pillar 3** | `packages/hdc-mono/` | `v1.0` | Strict `640 UPM` Coding Monospace (`HDCMono[wght]` Variable + 3 Statics + 24 `calt` Ligatures + Box Drawing) |
| **Pillar 4** | `packages/hdc-stencil/` | `v1.0` | Boolean-derived `HDC Stencil` (laser-cut/stamp bridge-safe) & `HDC Inline` (double-line display), `Regular` & `Bold` |
| **Pillar 5** | `packages/hdc-icons/` | `v1.0` | 108 Geometric Zero-Curve UI Icons (`24×24` SVGs + 3-weight Icon Fonts `U+E000–U+E06B` + React `<HDCIcon />`) |

## License
Licensed under the **SIL Open Font License 1.1** (`OFL-1.1`) with Reserved Font Name `"HDC Typeface"`.
