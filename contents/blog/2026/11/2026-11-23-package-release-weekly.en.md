---
layout: post
title: Weekly Package Releases — 2026-11-23
date: 2026-11-23
published: 2026-11-23
updated: 2026-12-13
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/23/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Gradle, Valkey, pnpm and Argo CD all shipped security fixes in the same week (four High-rated issues in Gradle, CVE-2026-130822 across every Valkey maintenance line), and pnpm 12.23.0 carries a breaking change (a change that requires you to modify existing code) by removing platform variants.

## This Week at a Glance

The period is 2026-11-16 to 2026-11-23 (KST). We confirmed new changes in 30 of the 87 tracked packages.

| Package | Version | Release notice | Changes |
|---|---|---|---|
| astro | 7.4.13 | [Yes](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | Fixes for server bundle size, i18n fallback and font preload |
| ClickHouse | v26.8.44.3-lts (7 patches) · v26.3.69.4-lts (5 patches) | [Yes](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs) | LTS backports: grant filter bypass, crashes and a `DROP TABLE` hang fixed |
| Zed | v1.29.3 (3 patches) | None | Linux Snap package added, prompt caching fix |
| pnpm | 12.23.0 · 12.22.0 · 11.29.0 · 11.28.13 | [Yes](https://github.com/pnpm/pnpm/blob/v12.23.0/.changeset/changelogs/pacquet%4012.23.0.md) | Many security fixes, platform variants removed, `pnpm edit` and `catalog migrate` added |
| 🔺 Major Electron | 45.4.1 · 45.3.4 · 44.11.5 (2 patches) · 43.8.12 (2 patches) | None | Large batch of Chromium-family fixes, proxy and webRequest bug fixes |
| Oxfmt | 0.79.0 | None | Formatting fix for parenthesized TypeScript instantiation expressions |
| Oxlint | 1.94.0 | [Yes](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | `flagUnions` option for `no-misused-promises`, experimental label dropped from `typeCheck` |
| Nuxt UI | 4.13.0 · 4.12.2 (2 patches) | [Yes](https://github.com/nuxt/ui/blob/v4/CHANGELOG.md) | `Toggle`, `ToggleGroup` and `ChatAttachment` components, `useToast().promise` |
| Nx | 23.3.3 | None | pnpm-workspace.yaml overrides now feed the affected calculation |
| FastAPI | 0.165.0 · 0.164.0 · 0.163.2 | [Yes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | Configurable request body size and form parsing limits |
| Homebrew | 7.0.15 (2 patches) | None | Install plans show bottle sizes and source builds, faster `brew uses` |
| Angular | 22.3.0 · 22.2.7 | [Yes](https://github.com/angular/angular/blob/main/CHANGELOG.md) | `HttpClient.query()`, route error boundaries, View Transitions stable |
| Hono | 4.13.20 (2 patches) | None | JWT `typ` verification option, cookie, compression and JSX fixes |
| React Router | 8.5.2 · 7.18.6 | [Yes](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md) | Streamed `<Suspense>` hydration, `HEAD` response leak and `redirect()` fixes |
| Rspack | 2.3.3 | None | Cache invalidation and tree-shaking fixes, HMR and stats performance |
| Turborepo | 2.11.13 (2 patches) | None | Experimental `turbo trace`, pnpm v13 lockfile support |
| Vitest | 5.1.1 | None | Many fixes around worker pools, coverage and retries |
| Argo CD | v3.6.2 · v3.5.8 · v3.4.14 | None | CVE-2026-77299 (regexp2 dependency) addressed, AppProject deny rule fix |
| 🔺 Major Bazel | 9.3.3 · 8.9.0 · 7.7.3 | [Yes](https://github.com/bazelbuild/bazel/blob/9.3.3/CHANGELOG.md) | Embedded JDK updates; 8.9.0 improves remote caching and adds `repository_ctx.patch(directory)` |
| Flutter | 3.50.1 | [Yes](https://github.com/flutter/flutter/blob/3.50.1/CHANGELOG.md) | Hotfixes for 3.50.0 Android build, missing asset and web issues |
| Gradle | 9.9.2 · 8.14.8 | [Yes](https://github.com/gradle/gradle/blob/v9.9.2/platforms/documentation/docs/src/docs/release/notes.md) | Four High-rated security vulnerabilities fixed |
| ollama | v0.40.17 | None | MLX runner concurrent generation, memory-based default parallelism |
| Optique | 1.4.0 · 1.3.7 · 1.2.14 · 1.1.14 · 1.0.16 | [Yes](https://github.com/dahlia/optique/blob/main/CHANGES.md) | Attached values such as `-n5`, aliases and environment variables in help |
| React Native Skia | v3.11.0 | None | Minimum macOS raised to 14.0, Android binaries downloaded differently |
| Rolldown | 1.3.3 | [Yes](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | Plugin timings table, chunk ordering and inline-const fixes |
| Spring AI | v2.1.0 · v2.0.3 | None | Hardened vector store filter escaping, modern MCP client connections |
| Spring Modulith | 2.2.0 · 2.1.3 · 2.0.10 | None | Event publication completion default changed (2.2.0), Spring Boot 4.2.0 |
| Storybook | 10.6.8 | [Yes](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | Faster story preloading |
| Upyo | 0.6.1 · 0.5.7 | [Yes](https://github.com/dahlia/upyo/blob/main/CHANGES.md) | Display names with commas no longer read as multiple recipients |
| Valkey | 9.2.0 · 9.1.4 · 9.0.8 · 8.1.12 · 8.0.13 · 7.2.16 | [Yes](https://github.com/valkey-io/valkey/blob/9.2.0/00-RELEASENOTES) | First stable 9.2 release, CVE-2026-130822 fixed on all lines |

## Changes by Package

### astro 7.4.13

A JavaScript web framework.

- Server bundles no longer include every content collection entry when no server-rendered route calls `render()`
- Fixed `i18n.fallback` failing with `i18nNoLocaleFoundInPath`
- Fixed `<Font preload>` emitting no preload links when a requested weight range (`"400 700"`) sits inside a variable font
- Fixed hydration of framework components that receive sparse arrays (arrays with holes) as props
- Projects that don't configure `fonts` get faster startup for every `astro` command

Release notice: [CHANGELOG](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.44.3-lts · v26.3.69.4-lts

A columnar database.

- **26.8 line (v26.8.42.13)**
  - Fixed a path-filtered grant such as `GRANT WRITE ON S3('https://bucket/allowed/.*')` authorizing locations outside the filter through paths containing `.` or `..`
  - Fixed projections returning rows removed by a lightweight `DELETE` after `ALTER UPDATE` and similar operations rebuilt them
  - Fixed a server crash on a `JOIN` onto a `COMPLEX_KEY_DIRECT` dictionary with a constant key
- **26.3 line (v26.3.69.4)**
  - Fixed a `DROP TABLE` that hung until server restart after a query using a materialized CTE failed
  - Fixed a double-free crash when an allocation failed because of the memory limit

Release notice: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.29.3

A code editor.

- Official Snap package for Linux added
- Fixed prompt caching not being preserved with the OpenAI Responses API
- Fixed mid-conversation system prompt updates not being applied
- Fixed the text finder not clearing when a search has no results
- Fixed a crash after moving a project with a split diff to a new window
- The terms shown by the installer were updated

Release notice: None

### pnpm 12.23.0 · 12.22.0 · 11.29.0 · 11.28.13

A package manager for Node.js.

- **Security fixes (all four versions)**
  - `otp` (the one-time code for two-factor authentication) is no longer read from any config file — CI that keeps it in a config file should switch to `--otp` or `PNPM_CONFIG_OTP` (a repository could write `otp: ${NPM_TOKEN}` beside its own `registry:`, and `pnpm publish` would send that environment variable to that registry, leaking a secret)
  - Registry packages that declare local filesystem dependencies such as `file:` or `link:` are rejected with `ERR_PNPM_LOCAL_SUBDEP_NOT_ALLOWED`
  - Registry credentials are sent only over HTTPS or loopback HTTP
  - `pnpm dlx`, `pnpm create` and global commands (`-g`) no longer read `.pnpmfile.cjs` or `.npmrc` settings from the current directory
  - Fixed `pnpm install` possibly skipping the `minimumReleaseAge` and `trustPolicy` checks after a registry change (12.22.0 and 11.28.13)
- **12.23.0**
  - `pnpm edit` added — opens an installed package in an editor
  - `pnpm catalog migrate` added — moves dependency specifiers into the catalog
  - `pnpm link --hard`, `pnpm update --tag` and `pnpm publish --new-version` added
  - Platform variants removed — `publishConfig.variants`, `pnpm pack --variant` and the variant options of `pnpm publish` are gone, so publish each platform build as its own package and list them in `optionalDependencies`
  - A frozen install of a lockfile that records variants fails with `ERR_PNPM_BROKEN_LOCKFILE` — resolve it again with `pnpm install`
- **12.22.0**
  - `globalPackagesConfig` section added, applying only to global packages
  - `pnpm why --ranges` added
- **11.29.0** — can recreate an incompatible `node_modules` without a TTY (for example in a Docker build)
- `pnpm pack` and `pnpm publish` now fail if a non-private package lists a private workspace package in `dependencies`

Release notice: [12.23.0](https://github.com/pnpm/pnpm/blob/v12.23.0/.changeset/changelogs/pacquet%4012.23.0.md) · [12.22.0](https://github.com/pnpm/pnpm/blob/v12.22.0/.changeset/changelogs/pacquet%4012.22.0.md) · [11.29.0](https://github.com/pnpm/pnpm/blob/v11.29.0/.changeset/changelogs/pnpm%4011.29.0.md) · [11.28.13](https://github.com/pnpm/pnpm/blob/v11.28.13/.changeset/changelogs/pnpm%4011.28.13.md)

### 🔺 Electron 45.4.1 · 45.3.4 · 44.11.5 · 43.8.12

A desktop app platform. The 45 line, a major version above the baseline (v44), keeps being updated.

- All three lines picked up close to 80–100 fixes at once from Chromium, V8, ANGLE, ffmpeg and others
- **45 · 44 lines**
  - The `ses.setProxy()` config survives a network service restart
  - webRequest header removals apply on redirects
  - The tray tooltip is restored when Explorer restarts on Windows
- **45 line**
  - Adds `dynamicId` to `Extension`
  - `webContents.centerSelection()` works on Windows and Linux

Release notice: None

### Oxfmt 0.79.0

A JS/TS formatter.

- Fixed an issue when formatting a parenthesized `TSInstantiationExpression` (a TypeScript expression with only generic arguments attached, like `fn<string>`)

Release notice: None

### Oxlint 1.94.0

A JS/TS linter.

- The `typescript/no-misused-promises` rule gained a `flagUnions` option
- Experimental label removed from `typeCheck` (linting that uses type information) in the documentation

Release notice: [CHANGELOG](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Nuxt UI 4.13.0 · 4.12.2

A UI library for Nuxt and Vue.

- **4.13.0**
  - New `Toggle`, `ToggleGroup` and `ChatAttachment` components
  - `useToast` gains a `promise` method
  - `ChatPrompt` gains `v-model:queue`
  - The module adds an `@nuxt/ui/eslint` config
  - Serbian locale added
  - Performance work, such as sharing theme computation results between components and no longer recompiling templates on every file change
  - Accessibility and focus fixes in `Table`, `Calendar` and `SelectMenu`
- **4.12.1 · 4.12.2**
  - Fixed handling of components compiled from a template string
  - Fixed `ContentSearch` escaping result text twice
- The `compare` utility now matches `null` only with `null` — check any select components where you mix `null` and `undefined`

Release notice: [CHANGELOG](https://github.com/nuxt/ui/blob/v4/CHANGELOG.md)

### Nx 23.3.3

A monorepo build system.

- The affected calculation (which projects a change impacts) now reads overrides from `pnpm-workspace.yaml`
- The Angular plugin loads the architect node host through its exported subpath

Release notice: None

### FastAPI 0.165.0 · 0.164.0 · 0.163.2

A Python web framework.

- **0.165.0** — adds configurable form parsing limits
- **0.164.0** — adds configurable request body size limits
- **0.163.2** — refactors query, header and form parameter extraction

Release notice: [release-notes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Homebrew 7.0.15

A package manager for macOS and Linux.

- `brew install` shows bottle (prebuilt binary) sizes and source builds in its install plan
- `brew uses` is faster because it loads fewer formulae
- Packages installed under an alias or old name can now be pinned
- Sigstore bundle verification works without vendored gems
- Fixed `brew fetch --all-platforms` failing with platform-specific casks

Release notice: None

### Angular 22.3.0 · 22.2.7

A JavaScript framework.

- **22.3.0**
  - Adds `HttpClient.query()` for HTTP QUERY requests
  - The router gains route error boundaries and redirect handling
  - Route resources become reactive and load dependent resources in parallel
  - `RouterLink` gets a `scroll` input and navigation options get `focusReset`
  - View Transitions are now stable
  - `@defer` viewport options gain `scrollMargin`
  - Template expressions support increment/decrement operators (`++`, `--`)
  - The compiler diagnoses numeric CSS properties that require units and unknown property bindings on `ng-template`
  - Close to 180 compiler-cli fixes and more diagnostics — check the build for new warnings or errors (especially for CSS units and non-iterable values passed to `@for`)
- **22.2.7** — throws NG0502 and NG0512 instead of a TypeError when a hydration comment or text node is missing

Release notice: [CHANGELOG](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### Hono 4.13.20

A web framework for edge environments.

- **4.13.20**
  - Fixed a lone double quote being accepted as a cookie value
  - Fixed compressed response headers not being sent for `HEAD` requests
  - Fixed a JSX issue where values of async Providers were not isolated from each other
  - Fixed optional properties not staying optional in the `JSONParsed` type
- **4.13.19**
  - Adds an option to the JWT middleware to verify the token header's `typ`
  - Adds an `overwrite` option to secure-headers
- The AWS Lambda adapters now keep a leading UTF-8 BOM in a text body

Release notice: None

### React Router 8.5.2 · 7.18.6

A routing library for React.

- **8.5.2**
  - Fixed streamed `<Suspense>` boundaries being discarded during hydration in development and re-rendered on the client
  - Cancels the discarded response body for `HEAD` requests, so a resource route streaming a file no longer leaks its file descriptor
  - `redirect()` and `replace()` no longer set `status: 302` on the `ResponseInit` passed to them
  - Fixed submissions to root form actions with search parameters when a `basename` is configured
  - Fixed `<ScrollRestoration>` throwing when `sessionStorage` is unavailable
  - Fixed a stale `useBlocker` left behind after its component is hidden and shown again with `<Activity>`
- **7.18.6** — brings the same kind of hydration and `HEAD` handling fixes to the 7 line
- `href()` now throws when a required parameter is `null` (matching the behavior for `undefined`)

Release notice: [CHANGELOG](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Rspack 2.3.3

A web bundler.

- **Cache**
  - The cache is invalidated when configured build dependencies change
  - Loader configuration and versions are included in cache keys
  - Module-not-found resolution results are cached
- Fixed tree shaking of CommonJS default re-exports
- Fixed shorthand property keys being dropped when identifiers are replaced
- Fixed embedded CSS source maps not respecting `devtool`
- Faster HMR chunk resolution and stats output
- The lockfile format of HTTP modules (modules imported by URL) is aligned with webpack (a commit marked `fix!`) — if you use that feature, check whether your lockfile is regenerated

Release notice: None

### Turborepo 2.11.13

A build system for JS/TS.

- Experimental `turbo trace` command added
- pnpm v13 lockfiles supported
- `turbo setup` runs dependency installs in parallel and gains a `--verbose` option
- Fixed every watch task rerunning after a file watcher rescan
- Fixed task output keeping color under `--no-color` and `NO_COLOR`
- Fixed, in affected detection, the scope of lockfile changes and the order in which `globalDependencies` are checked

Release notice: None

### Vitest 5.1.1

A unit test framework built on Vite.

- Timeouts throw dedicated error classes instead of a plain `Error`
- Each test attempt gets a new `signal`
- The worker pool no longer reuses workers that failed to start under `isolate: false` and terminates stuck forks workers
- Fixed handling of `--bail` and `--shard`
- Fixed crashed test files not being reported as failed by the JSON reporter
- Fixed v8 coverage for sub-processes
- Browser mode runs faster by reusing cached modules

Release notice: None

### Argo CD v3.6.2 · v3.5.8 · v3.4.14

A Kubernetes deployment tool.

- All three lines upgrade the `dlclark/regexp2` dependency to v2.13.0 in response to CVE-2026-77299
- AppProject destination deny rules (`!name`, `!server`) now reliably veto when they match
- Reduced memory use from retaining a decoded OpenAPI document per cluster
- **v3.6.2 · v3.5.8** — patch only the refresh annotation when refreshing an ApplicationSet instead of rewriting the whole object

Release notice: None

### 🔺 Bazel 9.3.3 · 8.9.0 · 7.7.3

A build tool. This includes the 9 line, a major version above the baseline (v8.7.0).

- **9.3.3** — updates the embedded JDK to 25.0.5.1
- **8.9.0**
  - Adds `repository_ctx.patch(directory)`
  - RepMaxCDC can be selected as the remote cache chunking function
  - Infers the version of registry modules when omitted in `module()`
  - Missing disk-cache entries are treated as cache misses
  - Fixed an action output handle leak on build cancellation
  - Fixed the end of test output being dropped on Windows
- **7.7.3** — updates the embedded JDK to 21.0.13.1

Release notice: [CHANGELOG](https://github.com/bazelbuild/bazel/blob/9.3.3/CHANGELOG.md)

### Flutter 3.50.1

A native app framework.

- Fixed Gradle configuration failing for Android apps that combine plugins with custom `buildType` settings
- Fixed assets whose names start with a dot (such as `.env`) or underscore folders being silently left out of the APK or AAB and causing runtime failures — Android releases built with 3.50.0 may be missing assets, so rebuild with 3.50.1
- Fixed every split APK getting the same `versionCode` in `--split-per-abi` builds
- Fixed the app freezing on the web when rendering dynamic text with `--wasm` and cross-origin isolation
- Fixed `build/web/index.html` being deleted on the web when a normal build follows a `--web-content-hash` build

Release notice: [CHANGELOG](https://github.com/flutter/flutter/blob/3.50.1/CHANGELOG.md)

### Gradle 9.9.2 · 8.14.8

A Java build tool.

- **Four security vulnerabilities fixed (both versions)**
  - SFTP repositories not verifying host keys (8.9 High) — host key verification is now enforced, so make sure the host keys of your SFTP repositories are registered
  - Transitive snapshot dependencies skipping dependency verification (8.8 High)
  - TestKit using a predictable directory in the system temporary directory (7.0 High)
  - The daemon registry being briefly readable by other local users when it is created (7.0 High)
- **9.9.2**
  - Fixed a regression since 9.8.0 that slowed the missing-dependency check for included builds
  - Fixed a 9.9.0 issue where plugin resolution failed when the repository answered the plugin marker jar request with 401 (GitLab group-level registry)

Release notice: [9.9.2 notes](https://github.com/gradle/gradle/blob/v9.9.2/platforms/documentation/docs/src/docs/release/notes.md) · [8.14.8 notes](https://github.com/gradle/gradle/blob/v8.14.8/platforms/documentation/docs/src/docs/release/notes.md)

### ollama v0.40.17

A tool for running open models locally.

- **MLX runner (the runner for Apple silicon)**
  - Supports concurrent generation
  - Chooses its default parallelism from available memory
  - Adapts saved history to memory pressure
- Weights are kept out of pinned host memory on Windows integrated GPUs
- The API preserves tool schema keywords it does not model
- The install script supports a preview channel

Release notice: None

### Optique 1.4.0 · 1.3.7 · 1.2.14 · 1.1.14 · 1.0.16

A type-safe CLI parser for TypeScript.

- **1.4.0**
  - Supports attached values for short options — `-n5` and `-xn5` work like `-n 5` and `-x -n 5`, and shell completion follows
  - A declared single-dash option such as `-name` takes precedence over splitting into attached values
  - `showAliases: true` shows command aliases in help
  - `showEnvironment` lists the environment variables bound to options
  - `key` option added for `choice()`
  - `normalizeInput()` added for value parsers
  - `errorUsage: "command"` added — shows the matched command's usage above parse errors
  - `collectDocPages()` added — collects command documentation without evaluating runtime callbacks
- **1.3.7 and the patches on older lines**
  - Fixed backslash handling in fish completion scripts
  - Fixed hidden commands disappearing from their own help
  - Fixed `map()` losing `bindEnv()` and `bindConfig()` fallbacks
- Tests that snapshot raw documentation objects or assert their exact keys may need updating because of new fields

Release notice: [CHANGES](https://github.com/dahlia/optique/blob/main/CHANGES.md)

### React Native Skia v3.11.0

A 2D graphics library for React Native.

- Minimum supported macOS version raised to 14.0
- Rendering presents at full refresh rate on ProMotion devices running macOS 14 or later
- Android binaries are now downloaded from GitHub releases — the install step may fail in CI without external access
- Fixed drawing an atlas under a perspective matrix with `drawAtlas`

Release notice: None

### Rolldown 1.3.3

A JS/TS bundler.

- Plugin timings are shown as a table
- `rolldown_plugin_chunk_import_map` gains an `include` option
- Common chunks that `import()` also loads can be inlined
- **Bug fixes (more than 30)**
  - Entry chunks and external imports now follow source order
  - A `var` read early through an import cycle or inside a function being wrongly inlined
  - A CommonJS entry's `module.exports` disappearing from CJS output
- Errors thrown in the `onLog` hook now fail the build
- An unknown `output.esModule` string and calling `this.load()` in `buildStart` are now rejected

Release notice: [CHANGELOG](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Spring AI v2.1.0 · v2.0.3

An AI application framework for Spring.

- **Input hardening (both versions)**
  - Escaping of filter expression values in the Redis, Typesense and Coherence vector stores
  - An expression depth limit in the filter parser
  - Stronger SSRF (an attack that makes the server send requests to unintended addresses) protection for Bedrock Converse media URLs
  - Isolation of semantic cache entries by scope
- **v2.1.0**
  - Adds modern MCP client connections and an async client type
  - Adds `FinishReasonCategory` for provider-agnostic finish reason normalization
  - Adds a SQL Server dialect for `JdbcSessionRepository`
  - Adds opt-in bulk upserts for the MongoDB Atlas vector store
  - Adds `ConnectionDetails` for OpenAI
- **v2.0.3** — based on Spring Boot 4.1.3

Release notice: None

### Spring Modulith 2.2.0 · 2.1.3 · 2.0.10

A toolkit for modular Spring Boot applications.

- **2.2.0**
  - Targets Spring Boot 4.2.0
  - Switches to in-transaction event publication completion by default
- **All three versions**
  - `WeekHasPassed.getStartDate()` respects the locale-specific first day of the week
  - Automatic scheduling activation is disabled when TimeMachine is active
  - Relationships in PlantUML diagrams are written in a deterministic order
- **2.1.3** — based on Spring Boot 4.1.3
- **2.0.10** — based on Spring Boot 4.0.10

Release notice: None

### Storybook 10.6.8

A UI component development tool.

- Story preloading in the manager is faster
- The Vite builder writes the full bundler graph to `preview-stats.json`

Release notice: [CHANGELOG](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Upyo 0.6.1 · 0.5.7

An email library for Node.js, Deno and Bun.

- Fixed display names containing commas or periods, such as `Doe, John`, being written unquoted in address headers and read as multiple recipients
- `formatAddress()` now quotes such names and escapes quotes and backslashes
- `parseAddress()` no longer mistakes an angle bracket inside a quoted name for the address delimiter

Release notice: [CHANGES](https://github.com/dahlia/upyo/blob/main/CHANGES.md)

### Valkey 9.2.0 · 9.1.4 · 9.0.8 · 8.1.12 · 8.0.13 · 7.2.16

A key/value store.

- **All five maintenance lines from 9.1.4 down to 7.2.16**
  - Fixed CVE-2026-130822 — a use-after-free crash in client eviction when `maxmemory-clients` is enabled
  - Fixed crashes with key names of 2 GiB or more
  - Fixed server panics related to Lua scripts
- **9.2.0 (first stable release of 9.2)**
  - `DELEX` added — deletes a key only when its value matches
  - `INCREX` added — increments and sets expiration atomically
  - `XACKDEL` and `XDELEX` added for streams
  - Named, reusable ACL roles (`ACL SETROLE`) added
  - Path Hash, a new radix-tree-backed data type (`PH*` commands), added
  - Server-side hot key detection (`HOTKEYS`) added
  - Forkless RDB snapshots and full synchronization added
  - Zstd and LZ4 stream compression for RDB added
  - A secondary TLS certificate setting added
- **9.2.0 behavior changes**
  - `ZRANGEBYSCORE`, `ZCOUNT` and related commands reject a bare `(` or an empty string as a score bound instead of treating it as 0
  - Active expiration of keys and hash fields increments the dirty counter, so `BGSAVE` may trigger more often
  - `OBJECT ENCODING` reports `btree` instead of `skiplist` for large sorted sets

Release notice: [9.2.0 RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.2.0/00-RELEASENOTES) · [9.1.4](https://github.com/valkey-io/valkey/blob/9.1.4/00-RELEASENOTES) · [8.1.12](https://github.com/valkey-io/valkey/blob/8.1.12/00-RELEASENOTES)
