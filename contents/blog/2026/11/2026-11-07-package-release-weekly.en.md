---
layout: post
title: Weekly Package Releases — 2026-11-07
date: 2026-11-07
published: 2026-11-07
updated: 2026-12-13
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/07/thumbnail.en.png'
github: ''
---

## ✍️ One-line summary

Next.js (16.4.5 and 15.5.29) shipped security-minded fixes such as stripping internal cookie headers from edge responses. Nuxt 4.6.4 added dev-server Host header validation and narrowed when `x-forwarded-proto` is trusted, and Hono 4.13.16 tightened JWT signature checks and fixed router and `mount` path handling. Rolldown 1.3.0 carries a breaking change (a change that requires fixing existing code): the CLI now rejects `--input` combined with positional entries. Omarchy reached 4.5.0 (🔺 major line).

## This week at a glance

The period is 2026-10-31 to 2026-11-07 (KST). We confirmed changes in 28 of the 87 tracked packages.

| Package | Version | Release notice | Changes |
|---|---|---|---|
| astro | 7.4.7 (3 patches) | [Yes](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | Image endpoint path check, `astro check`, i18n fallback fixes |
| pnpm | v12.18.0 · v11.28.11 (1 patch) | None | Publish/install packages with per-platform variants, peer path fixes |
| Electron | v45.2.3 (3 patches) · v44.10.2 (2 patches) · v43.8.7 (3 patches) | None | Chromium updates, `removeInsertedCSS()` fix |
| Oxfmt | v0.76.0 · v0.77.0 | None | Broader Vue template formatting (`parser:vue` handling changed) |
| Oxlint | v1.91.0 · v1.92.0 | [Yes](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | New rule options |
| Next.js | v16.4.5 · v16.4.4 · v15.5.29 | None | Internal cookie header stripping, `'use cache'` fixes |
| Nx | 24.0.5 (3 patches) | None | Many hardening, cache and daemon fixes |
| Homebrew | 7.0.12 | None | `info` and attestation lookup improvements |
| 🔺 Major Omarchy | v4.5.0 | None | Clipboard/emoji panels, Notion install entry |
| Vite | v8.3.6 | [Yes](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | Bundled dev mode and CSS dependency collection fixes |
| Angular | 22.2.5 · 21.2.26 · 20.3.35 | [Yes](https://github.com/angular/angular/blob/main/CHANGELOG.md) | `rxResource` `debugName`, forms and router fixes |
| Hono | v4.13.16 (2 patches) | None | Stricter JWT signature check, router and `mount` path fixes |
| Istio | 1.31.4 · 1.30.8 | None | istiod crash and authorization policy matching fixes |
| Nuxt | v4.6.4 | None | Dev-server Host validation, route rule fixes |
| Rspack | v2.3.1 | None | HMR, CSS and source map fixes |
| Visual Studio Code | 1.145.0 · 1.145.1 · 1.145.2 | None | Agent host and chat fixes |
| Vitest | v5.1.0 | None | Interactive failed-snapshot review, `vi.waitFor` option |
| Argo CD | v3.6.0 · v3.6.1 · v3.5.7 · v3.4.13 · v3.3.19 | None | 3.6 line UI and controller fixes |
| Bazel | 9.3.2 | [Yes](https://github.com/bazelbuild/bazel/blob/9.3.2/CHANGELOG.md) | linux-sandbox premature-kill fix |
| Biome | v2.6.5 · v2.6.6 | [Yes](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | Many new nursery rules |
| Gradle | 9.9.0 | [Yes](https://github.com/gradle/gradle/blob/v9.9.0/platforms/documentation/docs/src/docs/release/notes.md) | Kotlin DSL incremental compilation, wider `--tests` filtering |
| Lima | v2.3.0 | None | WSL2 mount support, sudoers matching fix |
| ollama | v0.40.15 (2 patches) | None | Model launcher and MLX support |
| React Native Skia | v3.9.1 · v3.9.0 | None | iOS/Android rendering thread fixes |
| Rolldown | v1.3.0 | [Yes](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | CLI breaking change, import attributes support |
| Rstest | v0.12.6 | None | `sequence.setupFiles`, parallel lifecycle hooks |
| Storybook | v10.6.6 | [Yes](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | StackBlitz embed restored |
| Tailwind CSS | v4.3.5 · v4.3.4 | [Yes](https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md) | Turbopack loader added, `@scope` and `color-mix()` fixes |

## Changes by package

### astro 7.4.7

A JavaScript web framework.

- **7.4.7** — fixes the image endpoint treating directories whose names differ only by letter case as being inside the build folder
- **7.4.6**
  - Fixed `astro check` exiting with code 0 despite errors — in CI, errors that used to pass may now fail
  - Fixed the `glob()` loader's file handling
  - Fixed an unnecessary page reload on first load
  - Fixed i18n fallback for on-demand rendered pages
- **7.4.5** — changes to the following
  - Background commands such as `astro dev status`
  - Handling of `import.meta.env` values
  - Requests with invalid percent-encoded paths

Release notice: [CHANGELOG](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### pnpm v12.18.0 · v11.28.11

A Node.js package manager.

- **v12.18.0** — publishes and installs packages with per-platform variants (variants uploaded from several machines can be published as one version, and a version made only of variants can be installed)
- `supportedArchitectures` is read as platform tags
- `pack --json` prints each archive's integrity value and size
- Warning added for undeclared required peer providers
- Fixed bugs in resolving relative `file:` peer paths, root overrides and catalog paths

Release notice: None

### Electron v45.2.3 · v44.10.2 · v43.8.7

A platform for building desktop apps with web technologies.

- **v45.2.3** — pulls in 120 changes from angle, chromium, dawn, ffmpeg, pdfium, skia and v8
- Fixed `removeInsertedCSS()` also removing user-origin stylesheets
- **44.x · 43.x** — the same kind of Chromium patches
- Experimental label dropped from the deprecated BrowserView APIs in the docs

Release notice: None

### Oxfmt v0.76.0 · v0.77.0

A JS/TS formatter.

- **v0.77.0**
  - `parser:vue` files are routed through the new HTML-family formatter, in an entry marked `!` (breaking) — Vue files may show a diff after upgrading
  - Vue template expressions and handlers are formatted as JS
  - `doctype` case is preserved in embedded content
  - Fixed Vite+ config root resolution

Release notice: None

### Oxlint v1.91.0 · v1.92.0

A JS/TS linter.

- **v1.91.0** — adds `allow` and `allowPattern` options to `react/capitalized-calls`, for exceptions to the rule
- **v1.92.0** — adds an `ignoreDeclarationMerge` option to `eslint/no-redeclare`, for exceptions to the rule

Release notice: [CHANGELOG](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Next.js v16.4.5 · v16.4.4 · v15.5.29

A server-rendering React framework.

- **v16.4.5**
  - Strips internal middleware cookie headers from edge responses
  - Fixes stale compressed framing on forwarded fetch responses
  - Fixes shared-shell poisoning from request-supplied placeholder params
  - Fixes the cache key when `'use cache'` is used with binary arguments
  - Fixes cache reuse across different root params
  - `next/image` no longer misdetects AVIF/HEIC
- **v16.4.4** — switches from `jsonwebtoken` to `fast-jwt`
- **v15.5.29** — carries the cookie header, fetch framing and image detection fixes

Release notice: None

### Nx 24.0.5 (3 patches)

A monorepo build system.

- The graph server answers only local same-origin requests
- Nx Cloud credentials and task arguments are kept out of analytics and URLs
- Hardened git handling in `nx import`
- Hardened git/commit-derived input in `nx release`
- Cache restores stay inside task outputs
- A run fails when a continuous task (for example, a running server) exits non-zero
- `nx migrate` validates the metadata it fetches

Release notice: None

### Homebrew 7.0.12

A macOS package manager.

- `brew info` shows missing libraries even without dependencies
- `brew info` checks the latest runtime dependencies first
- Rate-limited attestation lookups are not retried
- Unchanged generated files are no longer reported as errors

Release notice: None

### 🔺 Major Omarchy v4.5.0

An Arch Linux setup that layers a Hyprland configuration on top. It is marked because its major number is higher than this report's baseline (v3.8.0).

- Notion added to the install menu
- Agent and fingerprint setup prompts appear once the machine is online rather than after the first update
- Fixed empty-result and long-message display in the clipboard panel and emoji picker
- Fixed a Hyprland replaced by an update not reloading the new config
- Support for the 2017 iMac 5K added
- Migrations run during the update

Release notice: None

### Vite v8.3.6

A frontend build tool.

- Fixed handling when plugin container close calls overlap
- Fixed CSS dependency collection for dynamic imports with queries
- Fixed the stability of chunk import map hashes
- **Experimental bundled-dev mode**
  - Allows named imports from Node built-ins
  - Reloads when an entry cannot be re-run

Release notice: [CHANGELOG](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.2.5 · 21.2.26 · 20.3.35

A JavaScript framework.

- **22.2.5**
  - Adds a `debugName` option to `rxResource`
  - Removes the attribute when an img/video `src` is null
  - Escapes comment markers
  - Forms: compat fields reflect required validators
  - Forms: `FormValueControl` supports `updateOn` blur and submit
  - Router: reads `focusReset` from navigation extras
- **21.x · 20.x** — one fix: compile only the template contents of a downgraded component

Release notice: [CHANGELOG](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### Hono v4.13.16 (2 patches)

A web framework for edge environments.

- JWT rejects a signature segment outside the base64url alphabet and a header containing `crit`
- **Fixes that appear to be merged from private security advisories**
  - Changes how `mount` builds the forwarded path
  - Changes how RegExpRouter handles line terminators
  - Changes RegExpRouter's wildcard middleware coverage
  - Changes how the CSS helper escapes closing tags

Release notice: None

### Istio 1.31.4 · 1.30.8

A service mesh.

- **1.31.4**
  - Fixed istiod crashing on malformed debug resource names
  - Fixed istiod crashing on nil to/from entries in an ambient authorization policy
  - Authority and Host header matching in authorization policies is now case-insensitive
  - The xDS proxy cluster ID is bound to the authenticated cluster
  - Fixed source IP matching on HBONE internal listeners

Release notice: None

### Nuxt v4.6.4

A server-rendering Vue.js framework.

- The dev server rejects unexpected Host headers
- `devServer.allowedHosts` setting added — you may need to set it if you open the dev server through another domain or a tunnel
- `x-forwarded-proto` is trusted only when opted in
- Details of untrusted thrown errors are no longer exposed
- Fixed wildcard tails in case-insensitive route rules
- Fixed paths with encoded slashes
- Fixed the island hash encoding

Release notice: None

### Rspack v2.3.1

A Rust-based web bundler.

- Fixed the Module Federation runtime's async startup handlers
- Fixed HMR chunk version validation
- Fixed inclusion of shared initial chunks in the CSS runtime
- Source maps now preserve missing source contents as `null`
- `split-chunks` keeps type and layer filters on the native path, improving performance

Release notice: None

### Visual Studio Code 1.145.0 · 1.145.1 · 1.145.2

A code editor.

- **1.145.2** — changes to the following
  - Agent host (file approval scopes, engine snapshots, signed-out Agents window startup)
  - Chat performance
  - A search bug that split surrogate pairs

Release notice: None

### Vitest v5.1.0

A Vite-based unit test framework.

- Failed snapshots can be reviewed and updated interactively
- **Experimental**
  - `message` option for `vi.waitFor` and `vi.waitUntil`
  - Trace timeline for Node tests
- `rootDir` is preserved in project paths
- Browser mode fails the run when a tester cannot connect — connection errors it used to skip silently

Release notice: None

### Argo CD v3.6.0 · v3.6.1 · v3.5.7 · v3.4.13 · v3.3.19

A Kubernetes deployment tool.

- **v3.6.1**
  - Fixed the controller panicking when the server-side diff applier fails
  - Fixed an empty action list for Rollouts without status
  - Fixed the UI ignoring `--rootpath/--basehref`
- The summary panel shows a CronJob's last scheduled and successful times

Release notice: None

### Bazel 9.3.2

A build tool.

- Fixed linux-sandbox actions being killed prematurely
- Removed the remote endpoint and instance flags from the action execution salt — the cache may be repopulated once on the first build
- Restored server JAR recompression in the Java rules

Release notice: [CHANGELOG](https://github.com/bazelbuild/bazel/blob/9.3.2/CHANGELOG.md)

### Biome v2.6.5 · v2.6.6

A frontend toolchain.

- **v2.6.5** — adds many nursery (experimental) lint rules, including rules that catch patterns such as array `forEach` and `await` inside `Promise.all`
- **v2.6.6** — adds many nursery (experimental) lint rules, including `noArrayMethodsOnArguments`, `noConstantComparisons`, `noErasingOperation`, `noNegatedArrayPredicate`, `noNumberArgumentOutOfRange`, `noSharedBranchCode` and more

Release notice: [CHANGELOG](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Gradle 9.9.0

A Java build tool.

- Kotlin DSL scripts are compiled with the Kotlin Build Tools API — recompilation after changing `buildSrc` or an included build is up to 65% faster in large multi-project builds
- The `--tests` filter applies to JUnit Platform tests that are not declared as methods, such as ArchUnit rules
- The wrapper task keeps your customized properties across upgrades
- The Problems API groups problems by area
- Windows Terminal shows build progress on the taskbar
- The User Manual is available as Markdown
- The User Manual has a new chapter on securing builds

Release notice: [Release notes](https://github.com/gradle/gradle/blob/v9.9.0/platforms/documentation/docs/src/docs/release/notes.md)

### Lima v2.3.0

A tool for easily running Linux virtual machines.

- Native WSL2 mounts are supported through path translation and boot-time bind mounting
- Closed a problem where sudoers entries could be satisfied by merged arguments
- QEMU runs in the instance directory instead of the current directory
- Changing the VM type of an existing instance prints a warning
- The docs now state that overlapping mounts are not supported

Release notice: None

### ollama v0.40.15 (2 patches)

A tool for running open models locally.

- `ollama launch` gained Kimi Code CLI support
- Gateway model names show up in Claude Desktop's model picker
- The MLX runner supports YaRN scaling for Qwen3 models
- The MLX runner rejects unsupported CUDA devices
- llama-server allows parallel requests for recurrent and vision models
- Fixed cloud web-search response decoding
- Fixed the OpenAI-compatible API overriding model sampler defaults — model defaults are used when sampling parameters are not set

Release notice: None

### React Native Skia v3.9.1 · v3.9.0

A 2D graphics library for React Native.

- **v3.9.1**
  - Keeps a view's native view from leaking out of its superview on iOS
  - Holds GPU work while the app is in the background
  - Presents one recording per vsync
  - Android: reduces Java calls when posting main-thread tasks
  - Android: no longer requests TransientAttachments on Imagination GPUs

Release notice: None

### Rolldown v1.3.0

A Rust-based JS/TS bundler.

- The CLI rejects `--input` combined with positional entries, like Rollup
- Experimental feature that passes import attributes to plugin hooks (`resolveId`, `load`, `transform` and others)
- The `notify` APIs are exposed
- Honors `NO_COLOR`
- `output.cleanDir` no longer follows output directory symlinks
- Tree-shaking fixes

Release notice: [CHANGELOG](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Rstest v0.12.6

A testing framework built on Rspack.

- Supports the `sequence.setupFiles` option
- Supports parallel lifecycle hooks
- Simplifies output with `passWithNoTests`
- Includes module loading time in test file scheduling
- Corrects CJS wrapper offsets in V8 coverage

Release notice: None

### Storybook v10.6.6

A UI component development tool.

- StackBlitz can embed the dev server again
- VRT packages added to telemetry

Release notice: [CHANGELOG](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Tailwind CSS v4.3.5 · v4.3.4

A CSS framework.

- **v4.3.4**
  - Adds `@tailwindcss/turbopack`, a Turbopack loader for Next.js
  - `@scope` variants now wrap utilities
  - Fixed a crash on every edit under Vite `bundledDev`
  - Fixed the fallback to WASM on platforms without native bindings
- **v4.3.5**
  - Improved canonicalization performance with many variant values
  - Fixed a crash on `color-mix()` without an interpolation method

Release notice: [CHANGELOG](https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md)
