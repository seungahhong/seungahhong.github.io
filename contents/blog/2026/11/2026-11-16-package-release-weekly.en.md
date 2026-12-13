---
layout: post
title: Weekly Package Releases — 2026-11-16
date: 2026-11-16
published: 2026-11-16
updated: 2026-12-13
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/16/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Grafana 12.4.15 shipped 8 CVE security fixes for an older maintenance line, and FastAPI 0.163.0 added `Depends(max_concurrency=...)` to cap how many instances of a dependency run at once.

## This Week at a Glance

The period is 2026-11-09 to 2026-11-16 (KST). We confirmed new changes in 4 of the 87 tracked packages.

| Package | Version | Release notice | Changes |
|---|---|---|---|
| FastAPI | 0.163.1 · 0.163.0 | [Yes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | `Depends(max_concurrency=...)` added, OpenAPI computed field fix |
| Grafana | 12.4.15 | [Yes](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | 8 CVE security fixes on the 12.4 line |
| Biome | v2.6.8 | [Yes](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | Many new nursery rules, type inference and lint performance improvements |
| React Native Skia | v3.10.2 · v2.15.5 · v2.15.4 · v2.15.3 | None | Frame pacing and `<Text>` rendering improvements, 2.x backports |

## Changes by Package

### FastAPI 0.163.1 · 0.163.0

A Python web framework.

- **0.163.0** — adds `Depends(max_concurrency=...)`, which limits how many instances of a given dependency can run at the same time (no semaphore code of your own needed)
- **0.163.1** — fixes the OpenAPI document being generated incorrectly when a response model contains a nested computed field

Release notice: [release-notes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Grafana 12.4.15

A metrics dashboard.

- 8 security fixes on the 12.4 maintenance line — CVE-2026-102589, CVE-2026-106472, CVE-2026-106475, CVE-2026-107365, CVE-2026-107509, CVE-2026-111000, CVE-2026-81843 and CVE-2026-82014
- moment-timezone bumped to reflect the 2026 time zone changes

Release notice: [CHANGELOG](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Biome v2.6.8

A frontend toolchain (formatter and linter).

- A large batch of nursery (experimental) rules added, including `noBufferConstructor`, `noDynamicRequire`, `noMisusedSpread`, `useSpyOn`, `noTailwindRestrictedClasses`, and rules for Vue and YAML
- Type inference narrows types after `typeof` and equality checks and evaluates conditional types such as `T extends U ? X : Y` — fewer false positives in type-aware rules
- Linting files without suppression comments is up to 61% faster
- Several bug fixes, such as the HTML formatter printing a comment twice or deleting comments after Svelte block delimiters
- An error is now reported when a GritQL plugin file name contains invalid characters

Release notice: [CHANGELOG](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### React Native Skia v3.10.2 · v2.15.5 · v2.15.4 · v2.15.3

A 2D graphics library for React Native.

- **v3.10.2**
  - Paces a canvas's frames with a single scheduler
  - Holds a present for the GPU on Android
  - Draws `<Text>` with a cached text blob
  - Moves CAMetalLayer color space tagging on iOS to the main thread
- **2.x line (v2.15.3 to v2.15.5)** — backports fixes from 3.x, including web improvements, rounding the iOS canvas size to the pixel grid, Android TextureView buffer handling, and keeping the frame of a disposed canvas

Release notice: None
