# Pillar 3 — HDC Mono (v1.0)

`spec.json` 공통 규격에 맞춘 **고정폭(`640 UPM`) 기하학 코딩 폰트 + 24종 코딩 합자(`calt`)** 패키지입니다.

- **Variable Font**: `fonts/variable/HDCMono[wght].ttf` & `.woff2` (`wght 300–700`)
- **Static Fonts**: `Light (300)` · `Regular (400)` · `Bold (700)` (`.ttf` & `.woff2`)
- **코딩 식별성**: 중앙 마름모 점이 찍힌 숫자 `0` vs `o/O`, 꺾임 발이 있는 `l` vs `1` vs `i`, 터미널 박스 드로잉(`─ │ ┌ ┐ └ ┘ ├ ┤ ┬ ┴ ┼`) 포함
- **24종 기하학 합자 (`calt`)**: `->`, `<-`, `<->`, `-->`, `<--`, `=>`, `==>`, `<==`, `<=>`, `==`, `===`, `!=`, `!==`, `<=`, `>=`, `<>`, `|>`, `<|`, `::`, `:=`, `++`, `--`, `//`, `...`

## VS Code / Cursor 적용 (`settings.json`)
```json
{
  "editor.fontFamily": "'HDC Mono', monospace",
  "editor.fontLigatures": true
}
```
