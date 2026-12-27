---
layout: post
title: Weekly Package Releases — 2026-12-27
date: 2026-12-27
published: 2026-12-27
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/27/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Prisma 8 and Rstest 1.0 arrived as first stable releases, while Grafana shipped CVE fixes across all six lines and Hono, pnpm and ClickHouse shipped security fixes too.

## This Week at a Glance

The period is 2026-12-20 ~ 2026-12-27 (KST). Of the 87 tracked packages, 26 had new changes.

| Package | Version | Release notice | Changes |
|---|---|---|---|
| astro (JavaScript web framework) | 7.5.3 | [Yes](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | Missing and duplicate CSS, chunk caching across deploys, CSP hash fixes, wider incremental builds |
| ClickHouse (columnar database) | v26.12.9.19-stable (8 patches) · v26.8.78.4-lts (8 patches) · v26.3.85.2-lts (5 patches) | [Yes](https://github.com/ClickHouse/ClickHouse/blob/master/CHANGELOG.md) | New Docker image and network defaults in 26.12, privilege bypass and crash fixes in LTS |
| Zed (code editor) | v1.34.0 | None | More worktree trust prompts, stronger remote and collaboration security, Inline Assistant removed |
| pnpm (Node.js package manager) | 12.31.0 | [Yes](https://github.com/pnpm/pnpm/blob/v12.31.0/.changeset/changelogs/pnpm%4012.31.0.md) | `fetch --filter` from the lockfile alone, `permissions check`, no credentials over plain HTTP |
| Oxfmt (JS/TS formatter) | 0.84.0 | [Yes](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md) | Breaking: formats `.svelte` files natively |
| 🔺 Major Nx (monorepo build system) | 24.2.1 (2 patches) | None | Angular 20 and Storybook 8 support dropped, Storybook 11 and TypeScript 7.1 supported |
| Deno (TypeScript runtime) | v2.9.10 | [Yes](https://github.com/denoland/deno/blob/v2.9.10/Releases.md) | `deno publish` and `deno pack` run the jsr CLI, EC public key validation, HTTP parser fix |
| FastAPI (Python web framework) | 0.168.5 (2 patches) | [Yes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | Requests 2\~9x faster in apps with many routes (600-route benchmark) |
| Git (distributed version control) | v2.98.0 | [Yes](https://github.com/git/git/blob/v2.98.0/Documentation/RelNotes/2.98.0.adoc) | `git history squash`, automatic `.git-blame-ignore-revs`, stronger HTTP retries |
| Grafana (metrics dashboards) | 13.4.1 · 13.3.4 · 13.2.9 · 13.1.13 · 13.0.16 · 12.4.18 | [Yes](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | CVE fixes on every line (CVE-2026-110329 and others), public dashboard rendering fixed |
| Homebrew (macOS package manager) | 7.0.22 | None | Cask conflicts shown and rechecked, untrusted taps skipped, bottles verified without downloading |
| 🔺 Major Omarchy (Arch Linux Hyprland setup) | v4.6.3 (2 patches) | None | Automatic keyring repair, Surface and Zenbook hardware support, captive portal handling |
| Vite (frontend build tool) | 8.4.6 (2 patches) | [Yes](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | `es2026` target for lightningcss, standard decorators lowered, asset inlining fixes |
| 🔺 Major Hono (web framework for the edge) | 5.0.6 (3 patches) · 4.13.28 | None | Security fixes for JSX escaping, slow `Content-Type` handling and HEAD stream leaks |
| 🔺 Major Prisma (TS/Node.js database toolkit) | 8.0.1 | [Yes](https://github.com/prisma/prisma/blob/v8.0.1/CHANGELOG.md) | First stable Prisma 8 release, PostgreSQL is GA and other databases are Early Access |
| vLLM (LLM serving) | 0.36.0 | None | Qwen4 MoE, Molmo3 and other models, wider Rust frontend, GPTQ kernels removed |
| Biome (frontend toolchain) | 2.6.12 | [Yes](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | 16 new nursery rules, `noArrayForEach` removed, better Svelte support |
| Jotai (React state management) | 3.1.1 | None | Skips an unneeded dependency check on unmount |
| Lima (Linux virtual machines) | v2.3.2 | None | `virtiofsd --readonly` for read-only mounts, atomic `ssh.config` writes |
| ollama (local open models) | v0.40.26 | None | Agent runtime in `ollama run -x`, GGUF loading fixed on macOS 14 |
| React Native Skia (Skia for RN) | v3.15.1 · v3.15.0 | None | GPU diagnostics APIs, renames such as `drawSvg`→`drawSVG`, faster rendering |
| Rolldown (JS/TS bundler) | 1.6.0 | [Yes](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | Breaking: external `export *` kept, runs in workerd and web pages, `renderBundle` hook |
| 🔺 Major Rstest (Rspack-based testing framework) | 1.0.0 | [Yes](https://github.com/web-infra-dev/rstest/blob/v1.0.0/website/docs/en/blog/announcing-1-0.mdx) | First stable release, stable APIs, 5\~16% faster than 0.12.6 with less memory |
| Rust (programming language) | 1.101.0 | [Yes](https://github.com/rust-lang/rust/blob/1.101.0/RELEASES.md) | `#[optimize]` and `profile.trim-paths` stabilized, Cargo fetches with the `git` CLI |
| 🔺 Major Storybook (UI component workshop) | 11.1.0 · 11.0.8 | [Yes](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | TypeScript 7.1 docgen, faster sidebar in large projects, lower idle memory |
| Vue Router (routing library for Vue.js) | 5.7.7 | [Yes](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | Query parsers in the experimental router, better parser warnings |

## Changes by Package

### astro 7.5.3

A JavaScript web framework.

- **CSS**
  - Fixed CSS missing from production when a `client:only` component is also imported by a content collection entry
  - Fixed islands loading styles the page already has a second time
  - Fixed missing CSS when building through a symlink or a path with different casing
- **Deploys and caching**
  - Chunks that import other chunks now get a new file name when `assetQueryParams` (such as Vercel's `?dpl=`) changes — caches from earlier deploys no longer mix in
  - Fixed lazy `import()` chunks being downloaded twice
- **CSP**
  - `style-src` lists only the hashes of inline styles the page renders
  - Fixed `context.csp` methods being ignored when called in middleware before `next()`
- **`experimental.incrementalBuild`**
  - `getCacheKey()` export supported for prerendered pages and endpoints
  - Compilation skipped for unchanged deferred content modules such as MDX
- Fixed an `ENAMETOOLONG` error when optimizing images with very long file names
- Fixed `UnknownContentCollectionError` when `astro sync` or `astro build` runs alongside a dev server

Release notice: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.12.9.19-stable · v26.8.78.4-lts · v26.3.85.2-lts

A columnar database.

- **26.12 breaking changes (existing configuration or code must be updated)**
  - Default server Docker image is now `FROM scratch`, with no shell or package manager — use the `-ubuntu` tag for the previous Ubuntu base, and mount a statically linked shell for `*.sh` init scripts
  - Docker servers without a password listen only on loopback inside the container — set `CLICKHOUSE_PASSWORD` or similar for outside access
  - Every use of a named collection requires the `NAMED COLLECTION` privilege — grant it before upgrading
  - Defining a disk in SQL requires the `SOURCES` grant of its storage
  - Concurrent `BACKUP` and `RESTORE` refused by default
  - `clickhouse-client` and `clickhouse-local` refuse obsolete settings on the command line
- **26.12 new features**
  - `Iceberg`, `Unity` and `Glue` catalogs are GA and on by default
  - `Chart` output format that draws query results, plus `XLSX` input and output formats
  - `Int512`, `UInt512` and `Decimal512` types added
- **LTS security and privilege fixes**
  - (26.8) `ALTER`, `UPDATE`, `DELETE` and `TTL` expressions require `SELECT` on the columns they read — they can no longer expose hidden columns
  - Fixed users with only `INSERT` being able to read other tables through the `additional_result_filter` setting
  - Fixed access to the temporary tables of other sessions
  - (26.3) Fixed `REVOKE SELECT` having no effect on nested columns
- **LTS stability fixes**
  - Fixed `DROP TABLE IF EMPTY` deleting nonempty temporary tables
  - Fixed a server crash when writing deeply nested `Array` values to Parquet, Avro and other formats
  - (26.3) Fixed the next `INSERT` deleting all data parts when a projection name contains a NUL byte

Release notice: [CHANGELOG.md](https://github.com/ClickHouse/ClickHouse/blob/master/CHANGELOG.md) · [v26.8.77.10-lts.md](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.8.77.10-lts.md) · [v26.3.83.10-lts.md](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.3.83.10-lts.md)

### Zed v1.34.0

A code editor.

- **Security**
  - Worktree trust required before opening dev containers or links in the Markdown preview
  - Git branch names, revisions and commit references that start with a dash rejected
  - Requests from collaboration guests to restore the host's trashed files rejected
  - Decompressed size of RPC messages limited
- Inline Assistant removed
- Retired GPT-4, GPT-5, GPT-5 Mini, GPT-5 Nano and o3 models removed
- External agent threads forked through ACP session fork
- Project-wide agent search skips symlinks, reducing duplicate results
- Fixed the UI blocking while opening a worktree, and crashes in incremental JSON parsing and Copilot edit predictions

Release notice: None

### pnpm 12.31.0

A Node.js package manager.

- **New features**
  - `pnpm fetch --filter` works from `pnpm-lock.yaml` alone — a Docker build can copy just the lockfile
  - `pnpm permissions check` added — fails when permissions await approval, so CI can catch them
  - `prune` value added to `patchedDependencies.unused` and `permissions.unused` — removes unused patches and permission entries automatically
  - `pnpm outdated --long` shows how long ago the latest version was published
- **Security fixes**
  - Credentials in a registry URL no longer sent to a plain-HTTP registry on another machine
  - Shebangs with characters a shell would interpret no longer copied into `node_modules/.bin` shims
  - Fixed one version without a publish time turning off the `minimumReleaseAge` check for the whole package
- **Behavior changes**
  - `pnpm install` fails when two workspace projects share a name and version
  - `pnpm deploy --frozen-lockfile` fails when the lockfile is missing or out of sync
  - With `ignoreScripts: true`, `pnpm run` skips `pre` and `post` scripts
- **Deprecation** — warns when a registry route inferred from `_auth` in the global `config.yaml` is used
- Lower peak memory use in `pnpm install`

Release notice: [pnpm@12.31.0.md](https://github.com/pnpm/pnpm/blob/v12.31.0/.changeset/changelogs/pnpm%4012.31.0.md)

### Oxfmt 0.84.0

A JS/TS formatter.

- Formats `.svelte` files natively — classed as a breaking change, so formatting output may differ

Release notice: [npm/oxfmt/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md)

### 🔺 Major Nx 24.2.1 · 24.2.0

A monorepo build system.

- **Breaking changes**
  - Angular 20 support dropped
  - Storybook 8 support dropped
- **New features**
  - Storybook 11, Angular 22.3 and webpack-dev-server 6 supported
  - Internal calls adapted to the TypeScript 7.1 API
  - Install tasks for Playwright browsers and the Cypress binary inferred automatically
  - `--exclude-files` and `--include-files` added to `nx watch`
  - Rust task orchestrator and daemon client added behind `NX_NATIVE_EXPERIMENT` (experimental)
- **Deprecation** — the `tsgo` compiler option
- `run-many` now fails when a project pattern matches no project
- Dependencies with security advisories updated, including `brace-expansion` (GHSA-6jwq-xf8q-xcwh), `happy-dom` and Next.js
- **24.2.1** — `create-nx-workspace` offers Nx Cloud CI

Release notice: None

### Deno v2.9.10

A TypeScript runtime.

- `deno publish` and `deno pack` now run the jsr CLI
- WebCrypto validates raw EC public keys on import
- Fixed a freed HTTP parser continuing to deliver pipelined requests
- User-supplied `cachedData` ignored in `node:vm`
- Cache and lockfile keys kept stable across version 2.5.9 of the `url` library

Release notice: [Releases.md](https://github.com/denoland/deno/blob/v2.9.10/Releases.md)

### FastAPI 0.168.5 · 0.168.4

A Python web framework.

- **0.168.5** — faster routing, with no code changes needed
  - In a local benchmark with 600 routes, requests handled 2\~9x faster and the first request after creating the app up to 100x faster
  - Routers whose prefix does not match the request path are skipped
  - Handlers of included routes built on demand
- **0.168.4** — route caches excluded from `repr()` and equality of included routers

Release notice: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Git v2.98.0

A distributed version control tool.

- **New features**
  - `squash` subcommand added to the experimental `git history` to fold several commits into one, with commit signing options supported
  - `git blame` automatically uses the repository's `.git-blame-ignore-revs` as the default ignore list
  - `@{p}` added as shorthand for `@{push}`
  - `includeIf` can load configuration by hostname
  - `git ls-remote --show-object-format` added
  - `hook.<event>.enabled` can also disable hooks in the traditional hook directory
- **Renames and new defaults**
  - `credentialStore.lockTimeoutMS` renamed to `credentialStore.lockTimeout`
  - `git repo info` key renamed from `references.format` to `references.storageFormat`
  - `http.retryAfter` defaults to 10 seconds, with retry intervals that grow over time
- **Performance**
  - `git status` takes the index lock only when writing the index
  - `fetch.writeCommitGraph` updates the commit graph from newly fetched commits only
- **Fixes**
  - Fixed a regression that swapped the default expiry periods of reachable and unreachable reflog entries
  - Fixed possible data corruption from stale cache entries of closed packfiles
  - Fixed `git repack --drop-filtered --dry-run` actually rebuilding and deleting packs
- `gitsecurityboundary(7)` document added, describing the security boundaries Git guarantees

Release notice: [2.98.0.adoc](https://github.com/git/git/blob/v2.98.0/Documentation/RelNotes/2.98.0.adoc)

### Grafana 13.4.1 · 13.3.4 · 13.2.9 · 13.1.13 · 13.0.16 · 12.4.18

A metrics dashboard tool.

- **Security fixes**
  - All six lines — CVE-2026-110329, CVE-2026-130388, CVE-2026-130389, CVE-2026-142621
  - The five 13.x lines — CVE-2026-119063, CVE-2026-130404
  - 13.3.4, 13.2.9, 13.1.13 and 13.0.16 — CVE-2026-111023
  - 13.1.13, 13.0.16 and 12.4.18 — CVE-2026-111019
  - 13.4.1 — CVE-2026-111006
- Fixed public dashboards of other organizations not rendering (13.4.1, 13.3.4, 13.2.9)
- **13.4.1**
  - Fixed a crash when a constant variable references itself
  - v2 specs rejected on v0 and v1 dashboard updates
  - Git Sync keeps user annotations in files and reports the ones it ignores
- **13.3.4** — the OpenFeature endpoint returns 404 for undefined flags
- **13.2.9** — fixed Azure Monitor skipping the Batch API after a namespace is picked

Release notice: [CHANGELOG.md](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Homebrew 7.0.22

A macOS package manager.

- **Casks**
  - `brew info` shows cask conflicts and third-party taps
  - Conflicts rechecked right before installing, and dependent casks checked before removal
  - Command wrappers restored when an upgrade rolls back
- **Trust and verification**
  - Untrusted entries skipped in fuzzy search matches
  - Bottles verified without downloading them, and cached bottles verified offline
  - `gist-logs` uploads only real log files
- Ctrl-C stops parallel downloads
- Service definitions taken from the installed version
- Immediate binding enabled when compiling on Linux

Release notice: None

### 🔺 Major Omarchy v4.6.3 · v4.6.2

An Arch Linux Hyprland setup.

- **v4.6.2**
  - Broken Omarchy and Arch keyrings repaired during updates
  - Hardware support added for Surface Pro 12, Surface Laptop 8, ASUS Zenbook A14, Radxa Orion O6 and more
  - Captive portal sign-in browser isolated, with Tailscale DNS paused meanwhile
  - AUR updates limited to locally built foreign packages
  - Runaway app killed instead of an idle browser when memory runs out
  - `ollama-vulkan` chosen on Apple Silicon
  - `omarchy` commands reject invalid arguments and print usage with `--help`
- **v4.6.3**
  - Hermes set up with the installer from its 1.x releases
  - Wi-Fi power saving kept off on Intel BE211 and Qualcomm QCC2072

Release notice: None

### Vite 8.4.6 · 8.4.5

A frontend build tool.

- **8.4.6**
  - Standard decorators lowered by default in the dev server
  - `require()` no longer injected into files without import or export
  - `true` preserved for `preview.allowedHosts` when merging config
  - Asset inlining decisions and built URL caching fixed
  - Fixed pages that connect after an update missing it in bundled dev
- **8.4.5**
  - `es2026` build target supported for lightningcss
  - Build result closed on watch mode errors
  - Sourcemaps enabled for dynamic import variables in dev
  - Faster entry chunk lookup in HTML builds

Release notice: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### 🔺 Major Hono 5.0.6 · 5.0.5 · 5.0.4 · 4.13.28

A web framework for the edge.

- **Security fixes (5.0.5 and 4.13.28)**
  - Fixed strings not being escaped when a Promise is passed as the root to `renderToReadableStream` in `hono/jsx/dom/server`
  - Fixed slow processing when validating a long `Content-Type` with unclosed quotes
  - Fixed HEAD requests not canceling the stream of the GET response
- **5.0.5**
  - `scriptNonce` escaped in `Suspense` and `ErrorBoundary` scripts
  - SSG no longer writes through file symlinks that point outside the output directory
  - Signed cookies accept only the canonical base64 signature
  - method-override leaves HEAD and OPTIONS requests alone
- **5.0.6**
  - All trailing slashes removed in a single redirect
  - The `etag` middleware does not wait for server-sent events to end
  - SSG generates files for routes with a regexp param
  - Repeated ALB request headers combined with a comma on AWS Lambda
- **5.0.4** — the proxy drops `Expect` and `Connection` headers from the final request, and focus is kept when lists update

Release notice: None

### 🔺 Major Prisma 8.0.1

A TS/Node.js database toolkit.

- First stable release of Prisma 8 — there is no `8.0.0`, and the code matches `8.0.0-rc.30`
- **Maturity levels**
  - GA: PostgreSQL and most extensions, including pgvector and PostGIS
  - Early Access (may change in any version): MongoDB, MySQL, MariaDB, SQLite and Supabase, versioned `8.0.1-ea.0`
- **Installing and upgrading**
  - New projects start with `prisma orm init`
  - Upgrades from Prisma 7 follow a separate migration guide
  - From `rc.29` or earlier, upgrade in order through `rc.30` and edit the `package.json` entries by hand
  - ParadeDB users stay on `8.0.0-rc.29` until an extension for this release is published
- **Main changes that came in with `rc.30`**
  - `undefined` filter values and writes without a condition rejected — a missing value can no longer delete or update every row
  - PostgreSQL extensions declared by the application instead of the extension package
  - `lints()` and `budgets()` middleware and `.defaultSql()` removed
  - pgvector HNSW and IVFFlat indexes, `pg_trgm` similarity search and `ltree` support added
- Prisma 7 receives fixes for 18 months from this release

Release notice: [CHANGELOG.md](https://github.com/prisma/prisma/blob/v8.0.1/CHANGELOG.md)

### vLLM 0.36.0

An LLM serving engine.

- **Models** — support added for Qwen4 MoE, Molmo3, Ergo, OmniEVIE-4B, Cohere Transcribe 2.0 and Alpamayo 2 Edge
- **Rust frontend**
  - `/v1/messages`, beam search and client-executed tool search on `/v1/responses` supported
  - Render service removed from gRPC
- **Security** — multimodal features decoded elsewhere are validated, and nested checkpoint name matching is bounded
- **KV cache** — `MooncakePullConnector` added for decode-side reads, with opt-in layerwise transfer
- `--release-weight-page-cache` added — drops checkpoint pages from the page cache after loading
- `gptq_gemm` and `ExllamaLinearKernel` kernels removed
- **Deprecation** — use `ChatTemplateConfig` instead of `LLM(chat_template=...)`

Release notice: None

### Biome 2.6.12

A frontend toolchain.

- **New nursery (experimental) rules**
  - JavaScript: `noArrayReverse`, `noDeclarationsBeforeEarlyExit`, `noDuplicateLogicalOperands`, `noExcessiveNestedCalls`, `noMisleadingLineBreaks`, `noMismatchedAccessorTypes`, `noMismatchedArraySpreadFallback`, `useAsyncPromiseFunction`
  - Frameworks, HTML and tests: `useVueExpose`, `noSolidEarlyReturn`, `useSvgViewBox`, `useFormMethod`, `usePlaywrightWebFirstAssertions`
  - GitHub Actions: three rules that require names on workflows, jobs and steps
- Nursery rule `noArrayForEach` removed — `biome migrate --write` replaces it with `noForEach`
- The `useShorthandFunctionType` fix is now unsafe — it can break declaration merging
- Better formatting and name resolution for Svelte blocks and attributes, fewer false positives in Vue, Svelte and Astro rules
- Less memory used when emitting diagnostics

Release notice: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Jotai 3.1.1

A React state management library.

- Faster unmounts by skipping the pending-dependent check for atoms that are not invalidated

Release notice: None

### Lima v2.3.2

A tool for Linux virtual machines.

- `virtiofsd` started with `--readonly` for non-writable mounts on QEMU
- `ssh.config` written atomically, including the dynamic SSH address
- Directory permissions kept when cloning or renaming an instance
- Alpine 3.25 template added, and Kubernetes pinned to 1.38 in the k8s template
- nerdctl updated to 2.4.5

Release notice: None

### ollama v0.40.26

A tool for running open models locally.

- **`ollama run -x` (experimental)**
  - Agent runtime that uses tools added — shell commands need approval
  - Chats saved to and loaded from JSON
  - `--x-auto-verify` has the same model check the result after tool calls
- Fixed GGUF models failing to load on macOS 14
- Improved Muse Glimmer tool call parser
- OpenAI-compatible API accepts blank tool call arguments
- MLX runner refuses to start with CUDA when no GPU is visible

Release notice: None

### React Native Skia v3.15.1 · v3.15.0

The Skia graphics library for React Native.

- **v3.15.0 new features**
  - Frame timings and surface memory available through `CanvasRef.getStats()`
  - `Skia.getGpuCapabilities()`, `Skia.getGpuErrors()` and `Skia.gpu.isFallbackAdapter` added
- **v3.15.0 renames**
  - `SkCanvas.drawSvg` renamed to `drawSVG`
  - `2D` and `3D` in transform helpers, and `GPU`, `ID` and `JSI` in API names, now capitalized consistently
- **v3.15.0 fixes**
  - Native objects disposed with `Symbol.dispose`
  - Fixed native code misreading `Float32Array` uniforms, typed array views and fractional arguments
  - `useImage` and `useFont` ignore loads from a previous source
- **v3.15.1**
  - Faster rendering by recording only the nodes a commit changes and comparing props by content
  - Highest refresh rate requested from TextureView on Android

Release notice: None

### Rolldown 1.6.0

A JS/TS bundler.

- **Breaking change** — an entry's `export * from '<external>'` is kept in CJS, IIFE and UMD output
- **New features**
  - Rolldown can run in workerd and web pages
  - `renderBundle` hook added
  - CLI `--silent` option added to turn off warnings, logs and build summaries
- **Fixes**
  - Many fixes to CommonJS `.default` and `this` access and tree-shaking
  - Rebuilds when an inherited tsconfig changes
  - Warns when files with different contents are emitted under the same `fileName`
  - Warnings reported even when the build fails
- Lower memory use from fewer copies of sourcemaps and module ASTs

Release notice: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### 🔺 Major Rstest 1.0.0

A testing framework based on Rspack.

- **Stability** — core testing features, the JavaScript API and the Reporter API are now officially stable
- **Performance (compared with 0.12.6)**
  - Execution time down 5\~16% in typical benchmarks
  - Peak memory down more than 30% in jsdom tests
- **Browser mode**
  - Default viewport set to 1280x720 in both headless and headed modes
  - `frameLocator`, `contentFrame` and custom browser commands supported
  - `browser.headless` defaults to true in AI agent environments and on Linux without a display
- **Breaking changes**
  - Rspack runtime mode used by default
  - `browser.browser` and `--browser.name` options removed
  - `setTickMode` renamed to `setTimerTickMode`
- Markdown reporter used automatically in agent environments
- `allowOnly` option to reject `.only`, plus `--color` and `--no-color` flags, added

Release notice: [announcing-1-0.mdx](https://github.com/web-infra-dev/rstest/blob/v1.0.0/website/docs/en/blog/announcing-1-0.mdx)

### Rust 1.101.0

A programming language.

- **Language and compiler**
  - `#[optimize]` attribute stabilized — sets `size`, `speed` or `none` optimization per function
  - `#[inline(always)]` allowed together with `#[target_feature]`
  - WebAssembly `wide-arithmetic` target feature stabilized
  - `let_underscore_drop_guard` lint added for code that discards a `DropGuard` with `let _ = ...`
- **Stabilized APIs** — `String::into_chars`, `Vec::try_remove`, `split_once` and `rsplit_once` on slices, `sync::SyncView` and more
- **Cargo**
  - `profile.trim-paths` stabilized — sanitizes absolute paths in build outputs
  - `build.profile` and `install.profile` settings added — choose the default profile
  - Fetches with the `git` CLI by default when `git` is installed
- **Compatibility**
  - `#[cfg]` on expressions rejected when removing the expression would leave invalid syntax
  - The `OUT_DIR` environment variable no longer leaks into `cargo run` — code that relied on it needs a fix
  - Minimum external LLVM raised to 22
  - `std::vec::from_elem` deprecated — use `vec![x; n]`

Release notice: [RELEASES.md](https://github.com/rust-lang/rust/blob/1.101.0/RELEASES.md)

### 🔺 Major Storybook 11.1.0 · 11.0.8

A UI component workshop.

- **11.1.0**
  - React and Svelte docgen support TypeScript 7.1 — set up by `init` and `upgrade`
  - Sidebar rows of collapsed folders no longer built, cutting first paint from 3.2s to 1.3s at 20,000 entries
  - Idle Vitest runner shut down and dev server memory use reduced
  - Async story updates render again on Angular 22
  - Code snippet format configurable for Web Components
  - The `upgrade` command respects the `dryRun` option
- **11.0.8**
  - Docgen extracts a build's components in one call and follows the tsconfig's `customConditions` — frameworks that implement experimental docgen providers need to migrate
  - Link and Navigation mocks removed from TanStack

Release notice: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Vue Router 5.7.7

A routing library for Vue.js.

- **Experimental router**
  - Query parsers added, also supported in `addParams` and `compileQueryMatcher`
  - Index links stay active across groups
  - Warns about query parsers declared outside `$parsers`
- **unplugin** — warns about unknown query parsers, and reports a missing parser once on the route that declares it
- `class`, `style` and `key` types allowed on the Vapor `RouterView`

Release notice: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## Wrapping Up

Git 2.98 is meant to be the third-to-last release that prepares for Git 3.0. Rust plans to remove `std::vec::from_elem` in a later release, and Cargo's built-in Git support may also be dropped entirely in the future. Rstest plans to keep improving speed and memory use in large projects while exploring a combination of bundling and dynamic loading.
