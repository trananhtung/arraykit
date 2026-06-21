# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-06-22

### Added

- Grouping: `chunk`, `groupBy`, `keyBy`, `countBy`, `partition`, `uniqueBy`
  (identity or keyed, keeps first).
- Ordering: `sortBy` (stable, multi-selector), `zip` (tuple-typed, shortest
  wins), `range` (1–3 arg, supports step and descending).
- Numerics: `sum`, `sumBy`, `mean`, `minBy`, `maxBy`.
- All functions are pure (inputs untouched) and tree-shakeable.
- ESM + CJS builds, types, and CI across Node 18 / 20 / 22.
