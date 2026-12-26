# Pillar 5 — HDC Icons (v1.0 · 108 Geometric Icons)

`HDC Typeface`의 조형 문법(0% 곡선, 마름모, 45°/62° 사선, 날카로운 마이터 코너)과 `spec.json` 획 두께(`Light` · `Regular` · `Bold`)를 100% 공유하는 전용 UI 아이콘 라이브러리입니다.

- **SVG (`svg/`)**: 108종 개별 `24×24` `currentColor` SVG 파일
- **아이콘 폰트 (`fonts/`)**: `HDCIcons-Light/Regular/Bold` (`.ttf` + `.woff2`, PUA `U+E000–U+E06B`)
- **웹 (`web/`)**: `hdc-icons.css` + 검색·클릭 복사 지원 카탈로그 `icons-catalog.html`
- **React (`react/HDCIcons.tsx`)**: 타입 안전한 `<HDCIcon name="arrow-right" size={24} strokeWidth={2} />` 컴포넌트
