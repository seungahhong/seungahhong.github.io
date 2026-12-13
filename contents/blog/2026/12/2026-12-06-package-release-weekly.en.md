---
layout: post
title: Weekly Package Releases — 2026-12-06
date: 2026-12-06
published: 2026-12-06
updated: 2026-12-13
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/06/weekly/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Storybook shipped major version 11.0, which requires Node.js 22.12+ and TypeScript 5.9+; Istio fixed a security issue on three lines where DENY policies on `source.trustDomains` were not enforced; and Consul 2.1.1 and pnpm 12.25–12.27 fixed several security advisories.

## This Week at a Glance

The period is 2026-11-29 to 2026-12-06 (KST). We confirmed new changes in 29 of the 87 tracked packages.

| Package | Version | Release notice | Changes |
|---|---|---|---|
| Node.js (JavaScript runtime) | v26.14.0 (LTS) · v24.23.0 (LTS) | [Yes](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.14.0) | Adds `fs.mkstemp()`, `subprocess.timedOut`, `zlib.crc32c`; 24 adds `Buffer.stringLength()` and more |
| astro (JavaScript web framework) | 7.4.14 | [Yes](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | Fixes for template HTML escaping, action name encoding, and the scope of allowed image data URIs |
| ClickHouse (columnar database) | v26.8.56.12-lts (6 patches) · v26.3.77.6-lts (3 patches) | [Yes](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs) | Many security fixes, including MySQL SQL injection, permission bypasses and ODBC password exposure |
| Zed (code editor) | v1.31.0 | None | Native Windows sandbox, macOS protected-path bypasses closed, Ollama thinking level selection |
| pnpm (Node.js package manager) | 12.27.0 · 12.26.0 · 12.25.0 (1 patch) | [Yes](https://github.com/pnpm/pnpm/blob/v12.27.0/.changeset/changelogs/pnpm%4012.27.0.md) | Installs CLI tools via `aqua:`/`gh-release:`, global Rust crate installs, many security fixes |
| 🔺 Major Electron (desktop app platform) | 45.6.1 · 44.12.1 · 43.9.1 | None | Batch of Chromium/V8 fixes, window ownership and OSR texture bug fixes |
| Oxlint (JS/TS linter) | 1.96.0 | [Yes](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | Six jest/vitest `padding-around-*` rules added |
| Next.js (server-rendering React framework) | 16.5.0 | None | Turbopack minify-before-chunking and GC on by default, experimental Go server and `@next/mcp` |
| 🔺 Major Nx (monorepo build system) | 24.1.1 | None | Faster daemon and plugin worker startup, Nx version included in task hashes |
| FastAPI (Python web framework) | 0.165.2 (2 patches) | [Yes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | OpenTelemetry 1.46 logging compatibility, Swagger UI multi-file upload fix |
| Homebrew (macOS package manager) | 7.0.19 (2 patches) | None | Records versions of self-updating casks, `uninstall`/`doctor` cleanups, M6 CPU recognition |
| 🔺 Major Omarchy (Arch Linux Hyprland setup) | v4.6.0 | None | Opt-in Secure Boot, Windows dual boot, Auto Dock, VRR off by default |
| Vite (frontend build tool) | 8.4.1 | [Yes](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | Fixes for per-environment merging in `mergeConfig` and `bun` builtin handling |
| Angular (JavaScript framework) | 22.3.2 · 21.2.27 · 20.3.36 | [Yes](https://github.com/angular/angular/blob/main/CHANGELOG.md) | Hydration, `@defer` and forms fixes; blocks `window.opener` exposure in sanitized links |
| Istio (service mesh) | 1.32.1 · 1.31.5 · 1.30.9 | None | Security fix for unenforced `source.trustDomains` DENY policies, istiod crash fixes |
| Nuxt (server-rendering Vue.js framework) | 4.7.1 | None | Many Nitro v3 builder compatibility fixes, shared `useCookie` fix |
| Prettier (code formatter) | 3.10.2 | [Yes](https://github.com/prettier/prettier/blob/main/CHANGELOG.md) | Semicolon after `prettier-ignore`d class property, stops inferring `.eslintrc` as YAML |
| Rspack (web bundler) | 2.3.6 (2 patches) | None | Scoped view transition names in CSS Modules, SRI for ESM, performance improvements |
| Turborepo (JS/TS build system) | 2.11.14 | None | vlt package manager support, `turbo trace why` and `@turbo/trace` |
| Argo CD (Kubernetes deployment tool) | v3.6.4 · v3.5.10 | None | FIPS-mode crypto cleanup, changed `resource.selectors` exclusion behavior (3.6) |
| Biome (frontend toolchain) | 2.6.10 | [Yes](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | Many new nursery rules (Convex, Vue, Tailwind), 14–18% faster processing |
| Consul (service discovery/configuration) | v2.1.1 | [Yes](https://github.com/hashicorp/consul/blob/v2.1.1/CHANGELOG.md) | go-jose and x/net advisories addressed, XSS mitigation, peering deadlock fixes |
| Flutter (native app framework) | 3.50.2 | [Yes](https://github.com/flutter/flutter/blob/3.50.2/CHANGELOG.md) | Fixes Windows GPU crash and Linux rendering lockups, drops credentials from repository URLs |
| Jotai (React state management) | 3.1.0 | None | Removes `useReducerAtom` and `freezeAtomCreator`, fixes values shown inside Activity |
| ollama (run open models locally) | v0.40.21 (2 patches) | None | molmo3 support, stream error handling in the OpenAI-compatible API, Gemma 4 tool call repair |
| React Native Skia (Skia for RN) | v3.14.0 | None | Named errors, async decoding with `MakeFromEncodedAsync`, GPU memory budgets exposed |
| Rolldown (JS/TS bundler) | 1.4.0 | [Yes](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | Experimental `import defer`, persistent scan cache, parallel output writes |
| 🔺 Major Storybook (UI component development tool) | 11.0.2 · 10.6.10 | [Yes](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | Major 11: Node 22.12+ and TS 5.9+, CRA, Yarn PnP and test-runner support removed |
| Vue Router (Vue.js routing library) | 5.6.1 · 5.6.0 | [Yes](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | Experimental data loader API changes, in-component guards skipped during SSR |

## Changes by Package

### Node.js v26.14.0 · v24.23.0

A JavaScript runtime.

- **v26.14.0 (LTS, 'Lithium')**
  - Adds `fs.mkstemp()` for safely creating temporary files
  - Adds `subprocess.timedOut` to tell whether a child process ended on a timeout
  - Adds `crc32c` in `zlib`
  - Adds `mockReturnValue` and promise helpers in the test runner
  - Adds `--experimental-strip-private-modules` for stripping types from private modules
  - Faster `AbortSignal`
- **v24.23.0 (LTS, 'Krypton')**
  - Adds `Buffer.stringLength()` (a string's byte length) and `isLatin1`
  - Adds the HTTP header name/value checks `isValidHeaderName()` and `isValidHeaderValue()`
  - Adds `diff()` and `snapshot()` on `perf_hooks` histograms
  - `process.ref`/`unref` graduated from experimental
- Alpine Linux promoted to tier 2 support

Release notice: [CHANGELOG_V26.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.14.0) · [CHANGELOG_V24.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V24.md#24.23.0)

### astro 7.4.14

A JavaScript web framework.

- Objects that stringify to text, such as an `Error`, are now escaped in template expressions and JSX/MDX instead of being rendered as raw HTML
- An action name percent-encoded more than once can no longer reach a different action than the one `getActionContext()` reports
- `image.domains` and `image.remotePatterns` entries without a `protocol` now allow only `http` and `https` — to use data URIs, add a separate `{ protocol: 'data' }` entry to `remotePatterns` (`remotePatterns: [{}]` on its own no longer allows them)
- Fixed every later request failing on Cloudflare Workers after a request was cancelled during initialization
- Fixed `memoryCache()` returning a 500 when serving a cached 204, 205 or 304 response
- Fixed Fonts API fallbacks losing bold and italic styles

Release notice: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.56.12-lts · v26.3.77.6-lts

A columnar database.

- Fixed SQL injection into queries sent to MySQL servers that use `NO_BACKSLASH_ESCAPES`
- Fixed credentials being sent in plain text to a MySQL server that offers no TLS even when a CA is configured
- Fixed functions such as `getServerSetting` and `getMacro` showing server settings without a permission check
- Fixed the grant check of forwarded roles being bypassed through a forged `TCP_INTERSERVER` interface
- Fixed passwords in ODBC/JDBC connection strings being left in plain text in the bridge request URL (down to the 26.3 line)
- Fixed login handling when a user with the same name exists in another user directory such as LDAP (down to the 26.3 line)
- **26.8 line**
  - `Values` data read by streaming engines such as Kafka no longer has its SQL expressions interpreted
  - Fixed the `quantileDD` error
  - Reduced CPU overhead on inserts into tables with materialized views
  - Added the `normalizedQueryHashUnordered` function
- Tables in a `Filesystem` database must now be files inside the database directory

Release notice: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.31.0

A code editor.

- First stable release of the 1.31 series
- Windows now uses a native AppContainer sandbox
- Closed holes that allowed bypassing protected paths on macOS
- Fixed network checks in the Linux sandbox
- Thinking level selection for Ollama models
- Per-thread choice of model, profile and thinking effort
- The terminal highlights links on hover in mouse mode
- The Amazon Bedrock provider discovers its model list at run time

Release notice: None

### pnpm 12.27.0 · 12.26.0 · 12.25.0

A Node.js package manager.

- **12.27.0**
  - Adds the `gh-release:` protocol, which installs a tool from any GitHub repository's releases
- **12.26.0**
  - Installs command-line tools such as jq, ripgrep and the GitHub CLI from their publishers' release archives (`pnpm add gh@aqua:cli/cli`)
  - The lockfile records the per-platform download and its checksum
- **12.25.0**
  - Builds and runs Rust crates with `pnpm add -g crate:<name>` and `pnx crate:<name>`
  - `pnpm pack` takes package specs like `npm pack`
- **Security fixes**
  - Tarball, git and directory dependencies with an invalid `name` in `package.json` are refused — tarball URL and git dependencies without a `name` now fail with `ERR_PNPM_MISSING_PACKAGE_NAME`
  - Fixed two URL dependencies that could share one virtual store directory
  - Lifecycle scripts run with `/bin/sh` by default, so a bin named `sh` can no longer replace the shell
  - `pnpm view` strips control characters from its output
  - Addressed the bundled node-gyp's tar advisory (GHSA-7c32-79xj-j3jp)
- A named registry can no longer be called `aqua`

Release notice: [pnpm@12.27.0](https://github.com/pnpm/pnpm/blob/v12.27.0/.changeset/changelogs/pnpm%4012.27.0.md) · [pnpm@12.26.0](https://github.com/pnpm/pnpm/blob/v12.26.0/.changeset/changelogs/pnpm%4012.26.0.md) · [pnpm@12.25.0](https://github.com/pnpm/pnpm/blob/v12.25.0/.changeset/changelogs/pnpm%4012.25.0.md)

### 🔺 Major Electron 45.6.1 · 44.12.1 · 43.9.1

A desktop app platform.

- All three lines picked up a large batch of fixes cherry-picked from Chromium, V8, Skia, ANGLE and others (109 on 45, about 230 on 44 and 43), along with a zstd fix
- **45 · 44** — retarget the native window relay when a WebContents moves to another window, and draw menu bar access key underlines in the text color
- **45** — fixes a dangling pointer when releasing an offscreen-rendering shared texture
- **43.9 series** — updates the bundled Node.js to v24.23.0

Release notice: None

### Oxlint 1.96.0

A JS/TS linter.

- Six `padding-around-*` rules added for jest/vitest — enforce blank lines around `describe` blocks, `beforeEach`/`beforeAll`/`afterEach` blocks and groups of `expect` calls
- `require-template-description` rule added — requires descriptions on JSDoc template tags
- Fewer false positives in `preserve-caught-error` — a missing catch parameter is reported only when a new error is thrown

Release notice: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Next.js 16.5.0

A server-rendering React framework.

- **Turbopack**
  - `turbopackMinifyBeforeChunking` (minify before splitting into chunks) and garbage collection are on by default
  - Maximum chunk size setting for production builds
- **`'use cache'`**
  - `durableUseCacheEntries` is on by default
  - Fixed blocking revalidation for `fetch` and `unstable_cache`
- **Experimental**
  - Go front server for `next start` and Go routes (`experimental.goRoutes`)
  - `@next/mcp` package with auth and tool primitives
  - `router.experimental_prepare()`
- `experimental.lockDistDir` opt-out option removed — if you set `experimental.lockDistDir: false`, remove it

Release notice: None

### 🔺 Major Nx 24.1.1

A monorepo build system.

- Plugin workers no longer load the project graph and daemon client at startup
- The daemon no longer blocks on package manager spawns at startup
- Nx processes no longer run git in a repo with no remote
- The Nx version is now always hashed into task hashes — the first run after upgrading may refill the cache
- Fixed remote cache results with links inside the workspace failing to restore
- Fixed `nx:run-script` forwarding args without quoting

Release notice: None

### FastAPI 0.165.2

A Python web framework.

- **0.165.2** — fixes logging compatibility with OpenTelemetry 1.46
- **0.165.1** — fixes multiple file upload pickers in Swagger UI
- The docs now explain the CSRF risks of using Pydantic's `Json` type

Release notice: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Homebrew 7.0.19

A macOS package manager.

- Records the newer app version of self-updating casks and shows it in the upgrade line
- No longer reinstalls self-updating casks that are already current
- `uninstall` names only real dependents and reads options from each install receipt
- `doctor` suggests `autoremove` for unlisted dependencies
- Recognizes the Apple M6 CPU
- Returns exit code 141 when piped output is closed early
- Fixed a `tap-info --installed` crash

Release notice: None

### 🔺 Major Omarchy v4.6.0

A configuration set that builds a Hyprland desktop on Arch Linux.

- UEFI Secure Boot can be enabled as an opt-in (with documentation)
- Menu to move a Limine machine to systemd-boot
- Windows dual boot using an XBOOTLDR partition
- New Auto Dock that appears only on workspaces that have a window; the dock is translucent by default
- Hyprland VRR (variable refresh rate) is off by default
- The Epic Games Launcher can be installed alongside Steam
- Opening the laptop lid wakes the display and lock screen
- Improved hardware support for some MacBook and HP devices

Release notice: None

### Vite 8.4.1

A frontend build tool.

- Fixed `mergeConfig` not merging per-environment configs properly
- Fixed `bun` being treated as a Node builtin
- The dev server's `this.resolve` now defaults to `external: false`
- Environments without WASM SIMD fall back to the non-wasm es-module-lexer
- CSS module sizes are declared to Rolldown
- `ResolvedEnvironmentOptions` type exposed

Release notice: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.3.2 · 21.2.27 · 20.3.36

A JavaScript framework.

- **22.3.2**
  - Fixed hydration picking the wrong node after `<ng-content>` or `@let`
  - Fixed nested `@defer` blocks being dropped while the parent hydrates
  - Throws a coded error when an `@for` collection is not iterable
  - Blocked exposure of `window.opener` through sanitized HTML links
  - Fixed infinite numbers in signal forms
  - Aborts in-flight `FetchBackend` requests when the injector is destroyed
  - Cancels active navigations when the router is disposed
- **21.2.27 · 20.3.36** — one fix in the `upgrade` package for downgraded component templates

Release notice: [CHANGELOG.md](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### Istio 1.32.1 · 1.31.5 · 1.30.9

A service mesh.

- **Security fixes (all three lines)**
  - Fixed AuthorizationPolicies that DENY on `source.trustDomains` being silently not enforced
  - Fixed identity confusion in SAN tag classes
  - Fixed istiod not bounding the size of JWKS and OpenID discovery responses
- Fixed istiod crashing on the gateway-name label when Gateway API is disabled
- Fixed panics on an xDS NACK for an unsubscribed type and on waypoint DNS clusters without endpoints
- The CA CRL is now mounted in waypoint and gateway templates

Release notice: None

### Nuxt 4.7.1

A server-rendering Vue.js framework.

- **Fixes around the Nitro v3 server builder (introduced in 4.7.0)**
  - Mounting Nitro v2 middleware
  - The `swr` default
  - `matchedRoute.path` for legacy handlers
  - Copying public assets before prerendering
  - Prerendering `generate.routes`
- `useCookie` refs created outside components are now shared
- Fixed `useAsyncData`/`useFetch` throwing on WebKit 26
- Fixed the missing entry script modulepreload
- Performance — Vite environments are built concurrently, and the static app head is reused across requests

Release notice: None

### Prettier 3.10.2

A code formatter.

- Fixed a missing semicolon after a class property marked `// prettier-ignore`
- `.eslintrc` is no longer inferred as YAML (`inferredParser` from `--file-info` is `null`) — to format an extensionless `.eslintrc`, specify the parser yourself
- Flow definite assignment assertions (`value!: number`) are supported

Release notice: [CHANGELOG.md](https://github.com/prettier/prettier/blob/main/CHANGELOG.md)

### Rspack 2.3.6

A web bundler.

- View transition names inside CSS Modules are now scoped — check any code that relied on global `view-transition-name` values
- Import map integrity (SRI) is supported for ESM chunks
- Fixed Module Federation providers not being restored on a legacy cache restart
- Fixed string export names in RSC action entries
- Loader metadata is now preserved for inline requests
- Fixed ICSS value replacement in global keyframe names
- Many performance improvements in stats generation and loader handling

Release notice: None

### Turborepo 2.11.14

A JS/TS build system.

- vlt package manager support
- `turbo trace why --summary` added — explains why `turbo trace`, which picks only the tests affected by changed code, selected a test
- `@turbo/trace` plugins for jest and vitest added
- Tool installs can ask an ordered list of registries and read registries from files in the repository
- Files behind `node_modules` links are no longer hashed as task inputs — the cache may refill right after upgrading
- A task extended without inputs keeps its default inputs

Release notice: None

### Argo CD v3.6.4 · v3.5.10

A Kubernetes deployment tool.

- **Both lines**
  - In FIPS 140-3 mode the server encryption key is derived with HKDF
  - FIPS 140-only mode uses AES-GCM with a random nonce and only compatible SSH ciphers
  - Endpoints subsets are sorted with SHA-256 instead of MD5
  - Fixes for application list sorting, UI extension loading, and CSS source maps being compiled into production bundles
- **v3.6.4** — a controller change, marked breaking (`!`), that excludes target resources filtered out by `resource.selectors`; sync targets may change
- **v3.5.10** — an OCI fix that falls back to a repository-scoped request when the registry ping fails

Release notice: None

### Biome 2.6.10

A frontend toolchain.

- **New nursery (experimental) rules**
  - About ten rules for the Convex backend
  - Vue rules (such as `noVueComputedPropertyCall`)
  - `noTailwindLegacyImportant` for Tailwind's old `!important` syntax
  - TanStack Query rules
  - General rules such as `noArrayReduce`, `useElseIf` and `useSetMethods`
- Commands such as `biome check`, `lint` and `format` are 14–18% faster
- Fixed Tailwind rules scanning the whole project
- Fixed a regression that followed symbolic links inside `node_modules`
- Fixed several Markdown formatter issues
- `biome migrate` moves `"recommended": true` to the new `"preset"` setting

Release notice: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Consul v2.1.1

A service discovery and configuration tool.

- **Security fixes**
  - Moves to `go-jose` v4 to address several advisories including GHSA-mgcc-cww5-fp2q
  - Updates `golang.org/x/net` to resolve GO-2026-6860 and GO-2026-6866
  - Sets `Content-Type: text/plain` on the invalid `max_stale` error response to mitigate XSS
  - Fixed an invalid value such as `yes` in `CONSUL_HTTP_SSL_VERIFY` disabling certificate verification
  - Fixed the gRPC resource commands not verifying TLS certificates
- **Bug fixes**
  - A deadlock that stalled cluster peering streams after a server restart
  - A deadlock between snapshot restore and streaming subscriptions
  - A collapse in catalog write throughput
- Leaving `P-256` out of `TLS.Outgoing.ECDHCurves` in the mesh config is now rejected

Release notice: [CHANGELOG.md](https://github.com/hashicorp/consul/blob/v2.1.1/CHANGELOG.md)

### Flutter 3.50.2

A native app framework.

- Fixed a Windows crash when the IO and raster threads do GPU work concurrently
- Fixed performance and lockup issues with the new Linux rendering
- Fixed iOS apps crashing when a plugin sends a message after the engine has shut down
- Fixed `flutter test --platform=chrome` re-downloading assets for every test suite
- `flutter_tools` no longer retains credentials embedded in the Flutter SDK repository URL and `FLUTTER_GIT_URL`
- Dart updated to 3.14.2

Release notice: [CHANGELOG.md](https://github.com/flutter/flutter/blob/3.50.2/CHANGELOG.md)

### Jotai 3.1.0

A React state management library.

- Deprecated utilities `useReducerAtom` and `freezeAtomCreator` removed — imports break if you use them, so switch to the replacements in the migration guide
- The v3 migration guide now explains their replacements
- Fixed a value set while hidden by React `Activity` not showing when it becomes visible again
- Fixed `store.set` failing to detect a change
- Fixed dependencies being pruned incorrectly when a superseded promise settles

Release notice: None

### ollama v0.40.21

A tool for running open models locally.

- The molmo3 model is supported on MLX, including grounding
- The OpenAI-compatible API sends an SSE error frame and `[DONE]` when an error occurs mid-stream
- The OpenAI-compatible API generates unique response IDs
- Gemma 4 tool calls missing a closing brace are repaired or reported
- Gemma 4's larger declared image budgets are honored
- The Claude and ChatGPT switches were removed from the macOS menu bar

Release notice: None

### React Native Skia v3.14.0

The Skia graphics library for React Native.

- Native code and the decoding, compiling and GPU factories throw named Skia errors
- Readbacks resolve with data or reject with a named error
- WebGPU device loss is followed
- `MakeFromEncodedAsync` added — decodes images off the JS thread
- GPU memory budgets are exposed to JS
- Fixed missing glyphs in `<TextPath>`
- Fixed anti-aliasing of Group clips on native
- Fixed `TypefaceFontProvider` not being accepted where a `FontMgr` is expected

Release notice: None

### Rolldown 1.4.0

A JS/TS bundler.

- `import defer` is supported through `experimental.importDefer` — deferred evaluation is kept in one-chunk and multi-chunk builds, import cycles, top-level `await`, and CommonJS and JSON modules
- Experimental persistent scan cache added
- `experimental.nativeMagicString` is on by default and the option was removed — remove it from your config if set
- Repeated `require()` of the same ES module returns the same object
- Output files are written in parallel
- Many bug fixes around top-level `await` in code splitting, CommonJS export resolution and HMR
- The docs now state that ES5 output is not supported

Release notice: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### 🔺 Major Storybook 11.0.2 · 10.6.10

A UI component development tool.

- **11.0 (major)**
  - Highlights automated setup and upgrades, typesafe stories, fast component testing and agentic UI review
  - Requires Node.js 22.12 or later and TypeScript 5.9 or later
  - Supports only Angular 21 and later
  - Removes support for Create React App, Yarn PnP and test-runner, as well as the `storybook ai` command
  - Removes deprecated APIs such as `ExternalDocs`, `viewport.defaultViewport`, `argTypes` `defaultValue`, and `argTypes` in the render and decorator context
  - `@storybook/nextjs` is deprecated, with removal planned for 12
- **11.0.2** — performance improvements in the Vitest addon and the Vite builder, and a fix for the dev server growing in memory on every edit
- **10.6.10** — fixes the import order of the React Native entrypoint

Release notice: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Vue Router 5.6.1 · 5.6.0

A Vue.js routing library.

- **5.6.0**
  - Experimental data loaders rewritten — `defineColadaLoader()` takes a function that returns Pinia Colada query options, and loader options such as `lazy`, `server` and `errors` move to the last argument
  - The data loaders' `commit` option was removed, leaving `'after-load'` as the only behavior
  - Path case sensitivity (`caseSensitive`) defaults to `false` and warns when unset
  - The unplugin gained a `trailingSlash` option
- **5.6.1**
  - In-component guards are skipped during SSR
  - Fixed segment decoding in PascalCase route names

Release notice: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## Wrapping Up

Next.js brought in several experimental features with 16.5.0 (the Go server and `@next/mcp`), so it is worth watching how they change in the next minor. Storybook's `@storybook/nextjs` is planned for removal in 12.
