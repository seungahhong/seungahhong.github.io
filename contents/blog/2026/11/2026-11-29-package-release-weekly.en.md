---
layout: post
title: Weekly Package Releases — 2026-11-29
date: 2026-11-29
published: 2026-11-29
updated: 2026-12-13
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/29/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Grafana shipped CVE fixes on all five of its maintained lines, Argo CD fixed seven security advisories and LogTape fixed two, while on the feature side Vite 8.4.0, Nuxt 4.7.0 and pnpm 12.24.0 each shipped a large minor release.

## This Week at a Glance

The period is 2026-11-22 to 2026-11-29 (KST). We confirmed new changes in 32 of the 87 tracked packages.

| Package | Version | Release notice | Changes |
|---|---|---|---|
| ClickHouse (columnar database) | v26.8.50.9-lts (6 patches) · v26.3.74.3-lts (5 patches) | [Yes](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs) | Fixes for missing rows with projections, `SET DEFAULT ROLE` readonly bypass, missing `REVOKE GRANT OPTION` |
| Zed (code editor) | v1.30.2 | None | First 1.30 stable: commit message model picker, setting to hide the title bar |
| pnpm (Node.js package manager) | 12.24.0 | [Yes](https://github.com/pnpm/pnpm/blob/v12.24.0/.changeset/changelogs/pnpm%4012.24.0.md) | `pnpm audit deprecations` and `audit engines`, install checks footer, stricter tarball reading |
| 🔺 Major Electron (desktop app platform) | 45.5.0 · 44.11.6 · 43.8.13 | None | Spellcheck crash and `prefers-contrast` fixes, Chromium fixes |
| Oxfmt (JS/TS formatter) | 0.80.0 | [Yes](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md) | Import sorting breaks ties for the same source by subgroup |
| Oxlint (JS/TS linter) | 1.95.0 | [Yes](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | New `no-unsafe-class-instance-assignment` rule |
| Nuxt UI (UI library) | 4.13.1 | None | Accessibility attributes, `useToast().promise` loading reset and other bug fixes |
| 🔺 Major Nx (monorepo build system) | 24.1.0 · 24.0.7 | None | ESLint v10 by default with migration, `bun.lock` for Bun, `classproperties` option removed |
| Grafana (metrics dashboard) | 13.3.2 · 13.2.7 · 13.1.11 · 13.0.14 · 12.4.16 | [Yes](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | CVE fixes on every line (CVE-2026-107561 and others) |
| Homebrew (macOS package manager) | 7.0.17 (2 patches) | None | Download credentials scoped to origin, download domains that look like options rejected |
| LogTape (JavaScript logging library) | 2.4.3 · 2.3.14 · 2.2.17 · 2.1.21 · 2.0.30 | [Yes](https://github.com/dahlia/logtape/blob/main/CHANGES.md) | Two security advisories in redaction and syslog, rotating file sink fix |
| Vite (frontend build tool) | 8.4.0 | [Yes](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | `server.fs.strict: 'extended'`, bundled dev mode for SSR, `--configLoader=runner` deprecated |
| ESLint (JavaScript code analysis tool) | 10.16.0 | [Yes](https://github.com/eslint/eslint/blob/main/CHANGELOG.md) | Suggestions for `eqeqeq`, `no-eq-null` and more, TypeScript false positive fixes |
| Hono (web framework for the edge) | 4.13.23 (3 patches) | None | Stricter input checks in `parseBody()`, JWT signatures, SSE `retry` and more |
| Kubernetes (container orchestration) | v1.37.3 · v1.36.7 | [Yes](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md) | Built with Go 1.26.11, scheduler crash and kubeadm etcd rollback fixes |
| Nuxt (server-rendered Vue.js framework) | 4.7.0 | None | Experimental `webmcp`, Nitro v3 server builder, concurrent client and server builds |
| OpenSearch (distributed search engine) | 3.10.1 · 2.19.8 | [Yes](https://github.com/opensearch-project/OpenSearch/blob/3.10.1/release-notes/opensearch.release-notes-3.10.1.md) | Bundled JDK updates, 2.19.8 blocks ptrace and addresses dependency CVEs |
| React Router (React routing library) | 8.5.3 · 7.18.7 | [Yes](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md) | Fixes for navigation options, `useBlocker`, `session.unset()`, limit on optional path combinations |
| Rspack (web bundler) | 2.3.4 | None | New Lightning CSS options, cache, RSC and tree-shaking fixes |
| Vitest (Vite unit test framework) | 5.1.2 | None | Fixes for browser mode mocking, retry snapshots, global setup error reporting |
| Argo CD (Kubernetes deployment tool) | v3.6.3 · v3.5.9 | None | Fixes for seven security advisories, better GitHub App installation lookup |
| Biome (frontend toolchain) | 2.6.9 | [Yes](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | Many new nursery rules (tests, Tailwind, TanStack Query), better Astro analysis |
| Crossplane (Kubernetes add-on for infrastructure) | v2.5.0 · v2.4.4 · v2.3.8 · v1.20.15 | None | Composition deletion policy and revision cleanup, stricter RBAC checks on patch lines |
| Gradle (Java build tool) | 9.9.3 | [Yes](https://github.com/gradle/gradle/blob/v9.9.3/platforms/documentation/docs/src/docs/release/notes.md) | Fixes 9.9.2 failing to start with `GRADLE_USER_HOME` on a RAM disk |
| ollama (run open models locally) | v0.40.19 (2 patches) | None | MLX runner and Metal decode performance improvements |
| podman (container engine) | v6.2.1 · v5.8.11 | [Yes](https://github.com/podman-container-tools/podman/blob/v6.2.1/RELEASE_NOTES.md) | Fixes for `kube play`, secrets in read-only containers, rootless `exec` |
| React Native Skia (Skia for RN) | v3.13.1 · v3.12.0 · v3.11.1 · v2.15.7 (2 patches) | None | New `Surface.flushAsync()` and `Skia.purgeGpuResources()`, App Store ITMS-91063 fix |
| Rolldown (JS/TS bundler) | 1.3.4 | [Yes](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | Built-in `injectPlugin`, `maxDuplicatedSize`, many code splitting and CJS fixes |
| Rust (programming language) | 1.100.1 | [Yes](https://github.com/rust-lang/rust/blob/1.100.1/RELEASES.md) | Fixes the 1.100.0 regression in recognizing `Iterator` impls |
| Storybook (UI component development tool) | 10.6.9 | [Yes](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | Telemetry detects React Native and Astro renderers |
| Valkey (key/value store) | 9.2.1 | [Yes](https://github.com/valkey-io/valkey/blob/9.2.1/00-RELEASENOTES) | Fixes the 9.2 regression where an expired certificate stopped TLS, plus crash fixes |
| Vue Router (Vue.js routing library) | 5.5.3 · 5.5.2 | [Yes](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | `__VUE_OPTIONS_API__` default fixed for Node ESM, experimental API cleanup |

## Changes by Package

### ClickHouse v26.8.50.9-lts · v26.3.74.3-lts

A columnar database.

- **26.8 line**
  - Fixed rows silently going missing when a `MergeTree` table with a projection is read with conditions such as an `AND` under a `NOT`
  - Fixed `REVOKE GRANT OPTION FOR` being accepted but then omitted from `SHOW GRANTS` and the persisted access metadata
  - Fixed index analysis missing matching rows for a primary key condition wrapped in a widening integer cast
- **Both lines**
  - Fixed a readonly session being able to change its default roles with `SET DEFAULT ROLE` when `readonly_restricts_set_role` is enabled
  - Fixed the secret key of keyed SipHash functions appearing unmasked in `system.query_log`
  - Fixed a table using another `S3Queue`/`AzureQueue`'s `keeper_path` deleting or moving that queue's source files — deleting or moving source files now requires a matching source and the `WRITE` grant
- Alpine-based images now run `apk upgrade` at build time to pick up security fixes for base packages such as OpenSSL

Release notice: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.30.2

A code editor.

- First stable release of the 1.30 series
- The model that writes commit messages can be chosen in the Git panel
- New action to fold the document at the current line's indentation
- New setting to hide the title bar
- The agent asks for confirmation on in-project file edits that match `always_confirm` patterns
- The agent streams thread saves into zstd
- **1.30.2** — fixes two clients fighting over one remote server

Release notice: None

### pnpm 12.24.0

A Node.js package manager.

- `pnpm audit deprecations` added — lists installed packages that the registry marks as deprecated
- `pnpm audit engines` added — lists packages that don't support the current Node.js version or platform
- Both commands exit with code 1 when such packages exist, so they can be used directly as CI checks
- A finished install shows a checks footer covering deprecated packages, peer dependency issues, the lifecycle scripts that ran and the lockfile's supply-chain verdict
- An updated dependency is printed on one line such as `↑ lodash 4.17.20 → 4.18.1`
- The install output format changed noticeably — check any scripts that parse it
- **Security fixes**
  - Tarballs whose headers npm could read differently (such as a malformed PAX header) are refused
  - `pnpm approve` no longer grants build scripts to a package with no pending request — if you relied on `pnpm approve <pkg>` in CI or another environment without an interactive terminal, switch to granting permissions in advance via `permissions` or `pnpm approve-builds`

Release notice: [pnpm@12.24.0 changelog](https://github.com/pnpm/pnpm/blob/v12.24.0/.changeset/changelogs/pnpm%4012.24.0.md)

### 🔺 Major Electron 45.5.0 · 44.11.6 · 43.8.13

A platform for building desktop apps with web technologies.

- **45.5.0** — adds `prefersAnimatedImagesStartPaused` to the values returned by `getAnimationSettings()`
- **45.5.0 · 44.11.6**
  - Fixed a crash when a spellcheck provider answers a superseded request
  - Fixed the system contrast preference not being reflected in the `prefers-contrast` media query
  - Fixed the response when `showMessageBox` is called with an already aborted signal
  - Picked up Chromium fixes
- **44.11.6** — fixes `webContents.centerSelection()` not working on Windows and Linux
- **43.8.13** — updates the bundled Node.js to v24.22.3

Release notice: None

### Oxfmt 0.80.0

A JavaScript/TypeScript formatter.

- When several imports come from the same source, import sorting now breaks the tie by subgroup — if the order of imports from the same source used to shift between runs, it is now stable
- Re-running the formatter right after upgrading may produce diffs that reorder imports from the same source

Release notice: [npm/oxfmt/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md)

### Oxlint 1.95.0

A JavaScript/TypeScript linter.

- TypeScript rule `no-unsafe-class-instance-assignment` added

Release notice: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Nuxt UI 4.13.1

A UI library for Nuxt.

- **Accessibility fixes**
  - Menu and sidebar toggles now set `aria-expanded`
  - Formatting buttons in `EditorToolbar` expose their pressed state
  - The dot hit area in `Carousel` grows to 24px
- The promise in `useToast()` now resets the loading fields when it settles
- `ChatPrompt` queues instead of stopping while the prompt has text
- Fixed loading the ESLint config on Windows

Release notice: None

### 🔺 Major Nx 24.1.0 · 24.0.7

A monorepo build system.

- **24.1.0**
  - ESLint v10 is the default, with a migration added for existing workspaces
  - Inferred ESLint and Vitest targets can now run from the workspace root
  - A pruned `bun.lock` is generated for Bun deploy outputs
  - The agentic `nx migrate` supports GitHub Copilot CLI
  - Preset generators no longer scaffold `apps` and `libs` folders
  - The deprecated `classproperties` babel preset option was removed
- **24.0.7**
  - Warns when a `dependsOn` `project:target` matches nothing
  - Avoids rebuilding the project graph twice for the same edit, among other fixes

Release notice: None

### Grafana 13.3.2 · 13.2.7 · 13.1.11 · 13.0.14 · 12.4.16

A metrics dashboard.

- **13.3.2**
  - Fixes CVE-2026-107561 and CVE-2026-88960
  - Preserves existing folder identities when provisioning creates child folders
- **13.2.7 · 13.1.11 · 13.0.14 · 12.4.16** — fix CVE-2026-107561 and CVE-2026-88960 plus CVE-2026-88943, three fixes in total

Release notice: [CHANGELOG.md](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Homebrew 7.0.17 (2 patches)

A macOS package manager.

- **Security-related fixes**
  - Download credentials are now scoped to the source origin
  - Download domains that look like command options are rejected
  - Update revisions are validated
- Self-updating casks are no longer upgraded redundantly
- Failed cask upgrades stay retryable
- Verbose `brew fetch` shows download locations

Release notice: None

### LogTape 2.4.3 · 2.3.14 · 2.2.17 · 2.1.21 · 2.0.30

A JavaScript logging library.

- The same fixes shipped on five maintenance lines
- **Security advisories fixed**
  - `@logtape/redaction` failing to redact sensitive values inside `Error`, `Map` and `Set` (GHSA-f9j8-mv7v-85gr)
  - `@logtape/syslog` emitting invalid header fields and structured data IDs as is (GHSA-2qxc-5xj9-7342)
- `getRotatingFileSink()` in `@logtape/file` no longer stops logging after the active log file is deleted
- `@logtape/otel` no longer pulls in OpenTelemetry dependency versions affected by GHSA-8988-4f7v-96qf

Release notice: [CHANGES.md](https://github.com/dahlia/logtape/blob/main/CHANGES.md)

### Vite 8.4.0

A frontend build tool.

- `server.fs.strict: 'extended'` added — narrows which files the dev server allows access to
- `environment.addSafeModule` added
- Bundled dev mode now works for SSR
- Worker chunks are included in the build manifest
- Failed CSS preloads can be retried
- Errors thrown in plugin hooks carry the plugin name
- The `--configLoader` option was stabilized and `--configLoader=runner` is now deprecated (scheduled for removal)
- `css.devSourcemap` moved to `dev.sourcemap.css`
- Bug fixes such as escaping import specifiers and skipping empty CSS files — empty CSS files are no longer emitted, so check any scripts that depend on the list of output files
- Build performance improvements

Release notice: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### ESLint 10.16.0

A JavaScript code analysis tool.

- `eqeqeq` gained a suggestion (a fix you can pick and apply in the editor) to compare with both `null` and `undefined`
- `no-eq-null` and `no-new-native-nonconstructor` gained suggestions too
- `no-shadow` handles TypeScript `import =` type imports
- Fixed TypeScript-related false positives in `no-use-before-define` and `no-invalid-this`
- `ESLint.CalculatedConfig` added as the return type of `calculateConfigForFile()`

Release notice: [CHANGELOG.md](https://github.com/eslint/eslint/blob/main/CHANGELOG.md)

### Hono 4.13.23 (3 patches)

A web framework for edge environments.

- `parseBody()` skips keys containing `constructor.prototype`
- JWT accepts only the canonical encoding of a signature — JWT signatures in a non-canonical encoding may now be rejected
- SSE rejects line breaks in `retry`
- Basic auth throws an error if the username or password is not a string
- Fixed a path param being able to change the host on the client

Release notice: None

### Kubernetes v1.37.3 · v1.36.7

A container orchestration platform.

- Both lines are now built with Go 1.26.11
- Fixed a scheduler crash when a Pod is rapidly deleted and recreated with the same name and namespace
- Fixed kubelet failing to register CSINode objects when a node is quickly recreated with the same name, which kept CSI volumes from attaching
- Fixed kubeadm's automatic rollback after a failed etcd upgrade restoring into the wrong directory
- **v1.37.3** — fixes a regression where default histogram buckets went missing with `NativeHistograms` enabled
- **v1.36.7** — fixes a 1.35+ regression where exec readiness probes stopped running once a pod began terminating

Release notice: [CHANGELOG-1.37.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md)

### Nuxt 4.7.0

A server-rendered framework built on Vue.js.

- Experimental `webmcp` feature for agent tools added
- Nitro v3 server builder added
- Many build performance improvements, such as building the client and server concurrently
- `<NuxtErrorBoundary>` now catches server-side errors and exposes `clearBoundaryError`
- `addRouteMiddleware` returns an unregister function
- `navigateTo` with `open` now defaults to `noopener` — if you use `window.opener` in windows opened this way, that behavior may change
- The dev server is denied access to Nitro's server output
- Route rules are applied to paths with repeated slashes and to payload URLs

Release notice: None

### OpenSearch 3.10.1 · 2.19.8

A distributed search engine.

- **3.10.1**
  - Fixes scripted source reads failing on compound segments because the Java agent denied opening the file
  - Updates the bundled JDK to 25.0.5.1
- **2.19.8**
  - Blocks ptrace and process memory access in the system call filter
  - Bounds the `min_hash` filter parameters to prevent OOM
  - Updates Jackson, zstd-jni and Netty to address multiple CVEs

Release notice: [3.10.1 release notes](https://github.com/opensearch-project/OpenSearch/blob/3.10.1/release-notes/opensearch.release-notes-3.10.1.md)

### React Router 8.5.3 · 7.18.7

A React routing library.

- **8.5.3**
  - `navigator.push()` and `replace()` from `<RouterProvider>` now forward options such as `mask`, `flushSync` and `viewTransition` instead of dropping them
  - Fixed `useBlocker` blocking twice
  - Fixed the current `actionData` disappearing while a submission to another route is loading
  - Fixed `session.unset()` not removing flashed values
  - Clicks on links with a `download` attribute are left to the browser
- **Both versions**
  - `matchPath` is limited to 12 optional (`?`) markers per pattern — route patterns with more than 12 optional segments are now rejected
- **7.18.7** — declares `@types/react` as an optional peer dependency

Release notice: [packages/react-router/CHANGELOG.md](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Rspack 2.3.4

A web bundler written in Rust.

- Lightning CSS gained the `lightDark` and `drafts.scrollNavigationControls` options
- Fixed restoring modules from cache while ignoring `force_build`
- Fixed unnecessary dependencies on extracted CSS modules
- Fixed client references returned by server actions going missing from RSC output
- Fixed tree-shaking and external CSS `@import` handling
- `swc_core` updated to 85.0.0 to keep React Compiler source maps
- HMR performance improved

Release notice: None

### Vitest 5.1.2

A unit test framework built on Vite.

- Browser mode no longer fails to mock assets and computed dynamic imports
- Failure screenshots are saved per instance
- A failed retry no longer leaves new snapshots behind
- Global setup errors are no longer reported as "no test files"
- Fixed duplicate coverage metrics caused by source map differences
- `--changed` is no longer allowed with `vitest related` — scripts that use `vitest related --changed` will be rejected from this version on

Release notice: None

### Argo CD v3.6.3 · v3.5.9

A GitOps deployment tool for Kubernetes.

- Both lines received fixes for seven security advisories
- Temporary certificate and key files are removed after adding a Helm repository
- API responses get no-cache headers
- GitHub App installation lookup is now per organization with a configurable timeout
- Apps are refreshed when a CRD they manage changes
- A stale operation state no longer overwrites a terminate request
- Fixed Kyverno policy health checks

Release notice: None

### Biome 2.6.9

A frontend toolchain combining a formatter and a linter.

- **A large number of new nursery (experimental) rules, including**
  - Rules for test code (`noTestGlobals`, `useTopLevelDescribe`, `useExpectToHaveLength` and more)
  - `noTailwindConflictingClasses` for conflicting Tailwind CSS classes
  - `useTanstackQueryExhaustiveDependencies` for TanStack Query `queryKey` dependencies
  - `noUnsafeSqliteInterpolation` for code that interpolates values into SQLite queries
- Scope analysis for Astro files improved
- Fixed a Markdown parser hang on block quote lines with only spaces after `>`
- Fixed several parser panics
- Some HTML and Markdown formatting output may change

Release notice: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Crossplane v2.5.0 · v2.4.4 · v2.3.8 · v1.20.15

An add-on for managing infrastructure with Kubernetes.

- **v2.5.0**
  - Compositions can have a deletion policy
  - Letting functions control the deletion of composed resources arrives behind the `--enable-function-controlled-deletion` flag
  - A Composition's `revisionHistoryLimit` cleans up old CompositionRevisions
  - Composition functions can be given optional credentials
- **Patch lines (v2.4.4 · v2.3.8 · v1.20.15)**
  - RBAC grants now require exact MRD ownership
  - Grant names are validated
  - Rules from rejected permission requests are revoked
  - Permission requests that used to pass may now be rejected

Release notice: None

### Gradle 9.9.3

A Java build tool.

- Fixed 9.9.2 failing to start when `GRADLE_USER_HOME` is on an ImDisk RAM disk
- The security fixes from 9.9.1 and 9.9.2 are still included

Release notice: [release notes](https://github.com/gradle/gradle/blob/v9.9.3/platforms/documentation/docs/src/docs/release/notes.md)

### ollama v0.40.19 (2 patches)

A tool for running open models locally.

- **MLX runner improvements (Apple Silicon)**
  - Decode and prefill on Metal got faster
  - Short histories are handled faster
  - Tensor helpers and model setup are now shared across architectures

Release notice: None

### podman v6.2.1 · v5.8.11

A container engine.

- **v6.2.1**
  - Fixed ConfigMaps and Secrets mounted as executable with `podman kube play` not being executable right at pod launch
  - Fixed the Docker-compatible API returning an empty image author
  - Fixed the Docker-compatible API failing to inspect networks without a gateway
- **Both versions**
  - Fixed read-only containers using secrets failing to start
  - Fixed `podman exec` failing to set `oom_score_adj` as a rootless user
- **v5.8.11** — fixes not being able to connect to a VM on Windows after the host was shut down

Release notice: [RELEASE_NOTES.md](https://github.com/podman-container-tools/podman/blob/v6.2.1/RELEASE_NOTES.md)

### React Native Skia v3.13.1 · v3.12.0 · v3.11.1 · v2.15.7

A library that brings the Skia graphics engine to React Native.

- **3.x**
  - `Surface.flushAsync()` added
  - `Skia.purgeGpuResources()` added for freeing GPU resources
  - Now uses one recorder per offscreen surface
  - Apple binaries for CocoaPods and SPM are now downloaded from GitHub releases — the download location for iOS binaries changed, so check this if GitHub downloads are blocked on your internal network
- **v3.13.1** — fixes the ITMS-91063 warning on App Store submission caused by build stamp file names
- **2.x (v2.15.6 · v2.15.7) backports**
  - Throws `SkiaSurfaceUnavailableError` when the web has no drawing surface
  - Accepts a `TypefaceFontProvider` wherever a `FontMgr` is expected

Release notice: None

### Rolldown 1.3.4

A JS/TS bundler written in Rust.

- Built-in `injectPlugin` with `include`/`exclude` added
- `maxDuplicatedSize` added — keeps widely copied chunks as files
- `declaredModuleSize` added — lets plugins declare a module's real size
- Passing the `watch` option to `build()` now warns
- **Many bug fixes, such as**
  - Code splitting counting JSON modules as 0 bytes
  - Overwriting `module.exports` of a CommonJS entry
  - Hangs when `resolveId` awaits `this.load()`
- The code splitting fixes may slightly change chunk composition

Release notice: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Rust 1.100.1

A systems programming language.

- Fixed a regression in 1.100.0 where a change to the unstable `const` version of `Iterator` caused some types not to be seen as implementing `Iterator` even when a valid implementation existed

Release notice: [RELEASES.md](https://github.com/rust-lang/rust/blob/1.100.1/RELEASES.md)

### Storybook 10.6.9

A UI component development tool.

- Telemetry now detects renderers for React Native, Astro and unlisted frameworks

Release notice: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Valkey 9.2.1

A key/value store.

- Fixed the server refusing to start or apply TLS configuration when an expired root certificate was left in a `tls-ca-cert-file` bundle, a result of the TLS loading change in 9.2.0 — fixed by restoring the pre-9.2 behavior
- **Crash fixes, including**
  - A `PHGET` crash during a forkless save
  - A double mutex unlock when reducing the number of IO threads
  - A use-after-free while handling a cluster bus message
- The upgrade urgency is MODERATE

Release notice: [00-RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.2.1/00-RELEASENOTES)

### Vue Router 5.5.3 · 5.5.2

The official routing library for Vue.js.

- **5.5.3**
  - `__VUE_OPTIONS_API__` now defaults to true in the Node ESM entry
  - `caseSensitive` option added to the experimental router
- **5.5.2**
  - The old `NavigationResult` was removed from the experimental API — if you used it, you need to update your code
  - Fixed experimental-feature bugs such as data loader context leaking between SSR requests and scroll restoration for vapor components

Release notice: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)
