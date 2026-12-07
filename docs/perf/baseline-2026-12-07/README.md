# Baseline performance — 7 décembre 2026

## Production (www.laureolivie.fr)

- `lighthouse-desktop-home-run1.json` — Perf 94
- `lighthouse-mobile-home-run1.json` — Perf 90, TBT 90 ms, LCP 3,6 s
- `lighthouse-mobile-formations-run1.json` — Perf 54, TBT 2150 ms, LCP 4,6 s

Conditions : Lighthouse 12.8.2, headless Chrome, mobile = `cpuSlowdownMultiplier=4`.

## Local post-correctif (`PORT=3010`, `npm run build && npm run start`)

- `lighthouse-mobile-formations-local-post-fix.json` — TBT 110 ms (LCP non comparable au live)
- `lighthouse-mobile-home-local-post-fix.json`

## Rejouer

```bash
npm run perf:lighthouse -- --out docs/perf/baseline-YYYY-MM-DD
npm run perf:lighthouse:mobile -- --out docs/perf/baseline-YYYY-MM-DD
```