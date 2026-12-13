---
layout: post
title: Weekly Package Releases — 2026-12-13
date: 2026-12-13
published: 2026-12-13
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/13/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Three Node.js LTS lines, six Valkey lines, Gradle, Grafana and Kubernetes all shipped security releases at once, and Hono shipped major version 5.0, which is ESM only and moves the runtime adapters into `@hono/*` packages.

## This Week at a Glance

The period is 2026-12-06 to 2026-12-13 (KST). We confirmed new changes in 35 of the 87 tracked packages.

| Package | Version | Release notice | Changes |
|---|---|---|---|
| Node.js (JavaScript runtime) | v26.15.0 (LTS) · v24.24.0 (LTS) · v22.24.0 (LTS) | [Yes](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.15.0) | Security release: 15–17 CVEs fixed in TLS, HTTP/2, crypto and more, 4 of them High |
| astro (JavaScript web framework) | 7.5.1 · 7.5.0 | [Yes](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | `serverIslands.routePrefix`, relocatable build output, experimental collection metadata |
| ClickHouse (columnar database) | v26.8.63.7-lts (7 patches) | [Yes](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs) | Uniform credential masking, privilege checks for `dictHas` and others, fixed KeeperMap path, crash fixes |
| Zed (code editor) | v1.32.0 | None | Staged/unstaged solo diff in the Git panel, negation patterns in the Linux sandbox, GPU memory leak fix |
| pnpm (Node.js package manager) | 12.29.0 · 12.28.0 | [Yes](https://github.com/pnpm/pnpm/blob/v12.29.0/.changeset/changelogs/pnpm%4012.29.0.md) | `install --filter` for selected dependencies, `rustup` tool, warnings ahead of pnpm 13, security fixes |
| 🔺 Major Electron (desktop app platform) | 45.7.0 · 44.12.2 · 43.9.2 | None | 84 fixes from Chromium, V8 and others (45), Ctrl+C handling restored on Windows (45, 44) |
| Oxlint (JS/TS linter) | 1.97.0 | [Yes](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md) | Three new JSDoc rules, wider `require-param` checks |
| Next.js (server-rendering React framework) | 16.5.1 | None | Go module verification of the bundled SDK, dependency install on Ubuntu 26.04, Go route diagnostics fixes |
| Nuxt UI (UI library) | 4.13.2 | None | prose Accordion and Tabs ignore components from untrusted `items` |
| Deno (TypeScript runtime) | v2.9.9 | [Yes](https://github.com/denoland/deno/blob/main/Releases.md) | Drops the TypeScript fork and type-checks with native tsc, `export =` is now an error |
| FastAPI (Python web framework) | 0.168.0 · 0.167.0 · 0.166.0 | [Yes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | Lifespan dependencies, `Annotated` in `dependencies=`, context manager dependencies |
| Grafana (metrics dashboard) | 13.4.0 · 13.3.3 · 13.2.8 · 13.1.12 · 13.0.15 · 12.4.17 | [Yes](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | Security fixes including CVE-2026-88965, new homepage and query editor GA, Jaeger exporter deprecated |
| Grafana Tempo (distributed tracing backend) | v3.1.2 · v3.0.6 · v2.10.11 | [Yes](https://github.com/grafana/tempo/blob/v3.1.2/CHANGELOG.md) | Dependency CVEs in brotli, go-jose, x/net and others, Tempo Operator moved to the community |
| Homebrew (macOS package manager) | 7.0.21 (2 patches) | None | `doctor` names link conflicts, `autoremove` shows how to restore, faster installs and audits |
| 🔺 Major Omarchy (Arch Linux Hyprland setup) | v4.6.1 | None | Secure Boot and boot order fixes, hardware support for ASUS, HP and Snapdragon laptops |
| React Native (mobile app framework) | 0.89.0 | [Yes](https://github.com/facebook/react-native/blob/main/CHANGELOG.md) | `useAppState()` hook, line-breaking props for Android `Text`, many removals such as `assets-registry` |
| Vite (frontend build tool) | 8.4.2 | [Yes](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | Plugin name on CLI startup errors, Svelte `#snippet` scan fix |
| Angular (JavaScript framework) | 22.3.3 | [Yes](https://github.com/angular/angular/blob/main/CHANGELOG.md) | Fixes for stuck `resource` reloads, form reset value sync and `NgControl` initialization |
| ESLint (JavaScript code analysis tool) | 10.17.0 | [Yes](https://github.com/eslint/eslint/blob/main/CHANGELOG.md) | Autofix skipped for rules suppressed in the suppressions file, many autofix safety fixes |
| 🔺 Major Hono (web framework for the edge) | 5.0.2 (2 patches) · 4.13.26 | [Yes](https://github.com/honojs/hono/blob/main/docs/MIGRATION.md) | Major 5: ESM only and Node 22.12+, adapters split into `@hono/*`, signed cookie format changed |
| Kubernetes (container orchestration) | v1.37.4 · v1.36.8 · v1.35.12 | [Yes](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md) | x/net and x/text CVEs, DRA admin access bug, garbage collector no longer follows redirects |
| React Router (React routing library) | 8.5.4 | [Yes](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md) | Stuck `loading` after fetcher redirects, 307/308 re-submission, error for absolute child routes |
| Rspack (web bundler) | 2.3.7 | None | CSS Modules scoping fixes, tree shaking of pure global calls, performance work |
| Spring Tools (Spring coding tools) | 5.5.0 | [Yes](https://github.com/spring-projects/spring-tools/blob/5.5.0.RELEASE/vscode-extensions/vscode-spring-boot/CHANGELOG.md) | Git baseline diff and dependency elements in the structure view, `${...}` placeholder warnings |
| Argo CD (Kubernetes deployment tool) | v3.6.6 · v3.5.12 · v3.4.18 | None | Negated namespaces applied to project destinations, cache TTL and Redis data loss recovery fixes |
| Biome (frontend toolchain) | 2.6.11 | [Yes](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | Six new nursery rules (`noUnsafeMemberAccess`, `useSetHas` and others) |
| Flutter (native app framework) | 3.50.3 | [Yes](https://github.com/flutter/flutter/blob/3.50.3/CHANGELOG.md) | Fixes for Impeller crashes and blank images on Android, Wayland scaling, frozen accessibility tree |
| Go (programming language) | go1.27.5 · go1.26.12 | None | Excessive allocation fixes in MIME and HTTP/2, ML-DSA signature required for sum.golang.org, compiler fixes |
| Gradle (Java build tool) | 9.9.4 · 8.14.9 | [Yes](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/release/notes.md) | Two security fixes including code injection in Kotlin DSL plugin accessors (Critical 9.3) |
| Lima (Linux virtual machines) | v2.3.1 | None | Faster guest agent reconnect, Podman v6 port detection, QEMU driver race condition fixes |
| ollama (local open model runner) | v0.40.22 | None | Cut-off streams reported as incomplete, stop sequences and batched decoding in the MLX runner |
| Rolldown (JS/TS bundler) | 1.5.0 | [Yes](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | Breaking: pull-based HMR and lazy compilation in dev mode, source phase imports, `inlineChunks` |
| 🔺 Major Storybook (UI component development tool) | 11.0.5 (3 patches) | [Yes](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | Dev server freeze after a file edit cut from 39 s to 2.2 s, faster startup, new automigration |
| Valkey (key/value store) | 9.2.2 · 9.1.5 · 9.0.9 · 8.1.13 · 8.0.14 · 7.2.17 | [Yes](https://github.com/valkey-io/valkey/blob/9.2.2/00-RELEASENOTES) | Security release: 8 CVEs fixed in the script debugger, RESTORE, Sentinel and more |
| Vue Router (Vue.js routing library) | 5.7.1 · 5.7.0 | [Yes](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | Breaking changes to experimental APIs, page tree builder, Vapor SSR hydration |

## Changes by Package

### Node.js v26.15.0 · v24.24.0 · v22.24.0

A JavaScript runtime.

- Security fixes on three LTS lines — 17 on the 26 line, 16 on the 24 line, 15 on the 22 line
- **Four rated High**
  - A `FileHandle` being released during in-flight HTTP/2 reads (CVE-2026-143941)
  - `authorized` not being reset on TLS renegotiation (CVE-2026-143942)
  - Verification of bracketed IPv6 server identities (CVE-2026-143943)
  - Prompts appearing while parsing public PEM (CVE-2026-143948)
- **Medium and Low fixes, such as**
  - TLS session resumption, CRL application and the handling of an empty `ca` list
  - HTTP/2 termination detection after GOAWAY and memory retention
  - Redaction of credentials in unparsable proxy URLs
  - A check of the heap snapshot destination in the permission model (CVE-2026-123873, Low)
- Many of the fixes make TLS verification stricter — check that connections still work if your code uses an empty `ca` list, PSK or external sessions
- OpenSSL 3.5.10, llhttp 9.5.0 and undici updated

Release notice: [CHANGELOG_V26.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.15.0) · [CHANGELOG_V24.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V24.md#24.24.0) · [CHANGELOG_V22.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V22.md#22.24.0)

### astro 7.5.1 · 7.5.0

A JavaScript web framework.

- **7.5.0**
  - New `serverIslands.routePrefix` option — changes the path prefix of server island requests, so when several Astro apps share one domain the path tells which app a request belongs to
  - The server code generated by `astro build` no longer contains absolute paths from the build machine — a `dist/` built in CI can be moved to another server or another operating system and run there; keep `node_modules/` next to `dist/` when deploying relocated output
  - Experimental `experimental.collectionMetadata` added — finds collections without knowing their names
  - Experimental support for keeping build-time content collections in a storage driver such as SQLite
  - Fixed `<ClientRouter />` writing to the browser history on every scroll, which could make internal links stop working for 10 seconds in Safari
  - Fixed the `file()` loader passing on an empty collection when its data file fails to parse — `astro build` now fails if a data file of the loader is broken
- **7.5.1** — fixes `astro dev --background` failing to start when `--root` is a relative path

Release notice: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.63.7-lts

A columnar database.

- **Access control**
  - Credentials in URLs and connection strings are now masked the same way in query logs, server logs, error messages, `EXPLAIN` and system tables
  - Functions such as `dictHas` and `dictGetHierarchy` check the privilege during query analysis as `dictGet` does
  - `KeeperMap` always appends the root path to `keeper_map_path_prefix`, so a table can no longer use arbitrary Keeper nodes
- Fixed server crashes in a `JOIN` that spills to disk, in deeply nested queries and when loading vector similarity indexes on inactive parts
- Fixed wrong results when a `WHERE` predicate was pushed to the other side of a `JOIN` whose keys have different types
- The last patch updates the base image of the distroless Docker images for glibc CVE-2026-136270
- `enable_block_number_column` and `enable_block_offset_column` can now be set only when the table is created
- `RESTORE` into a MergeTree table with `table_readonly = 1` is rejected
- `output_format_compression_level` no longer changes the HTTP response compression level

Release notice: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.32.0

A code editor.

- First stable release of the 1.32 line
- The solo diff view can show only staged or only unstaged changes
- Tab reuse and multi-selection in file diffs improved
- The Git panel always renders its tab bar
- The Linux sandbox gained negation patterns
- The debugger keeps Chrome open when debug targets exit
- Fixed GPU sprite atlas memory leaks for images and animations
- Fixed inlay hints duplicating when a language server restarts
- Fixed buffers not being reopened in language servers when their worktree root moves

Release notice: None

### pnpm 12.29.0 · 12.28.0

A Node.js package manager.

- **12.29.0**
  - `pnpm install --filter ".>eslint"` names direct dependencies and installs only those from the lockfile — a CI job can fetch just the tools it needs
  - A `crate:` entry in `devDependencies` builds the executables of a Rust crate and links them into `node_modules/.bin`
  - `rustup@tool:*` installs rustup itself as a tool
  - `dependenciesMeta.<name>.optional` marks a dependency optional in any dependency group
- **12.28.0**
  - Supports global installs of `aqua:` and `gh-release:` tools (`pnpm add -g`)
  - Warns, with what to use instead, about settings in `pnpm-workspace.yaml` that pnpm 13 will not read (`auditConfig`, `peerDependencyRules`, `updateConfig` and others)
- **Security fixes**
  - Fixed a stack overflow that crafted JSON, such as a malicious registry response, could trigger by bypassing the nesting limit (RUSTSEC-2026-0650)
  - The default reporter strips control characters from project paths so that a directory name cannot manipulate the install output
- An install that fails with `ERR_PNPM_PEER_DEP_ISSUES` under `strictPeerDependencies` no longer saves `pnpm-lock.yaml`

Release notice: [pnpm@12.29.0](https://github.com/pnpm/pnpm/blob/v12.29.0/.changeset/changelogs/pnpm%4012.29.0.md) · [pnpm@12.28.0](https://github.com/pnpm/pnpm/blob/v12.28.0/.changeset/changelogs/pnpm%4012.28.0.md)

### 🔺 Major Electron 45.7.0 · 44.12.2 · 43.9.2

A desktop app platform.

- **45.7.0**
  - Brings in 84 selected fixes from ANGLE, Chromium, Dawn, ICU, Skia, V8 and WebRTC
  - Switches the source hash of the V8 code cache to BoringSSL
- **45 · 44 lines** — restore Ctrl+C handling for the browser process on Windows
- **44.12.2** — that fix and internal patch cleanup only
- **43.9.2** — internal patch cleanup only

Release notice: None

### Oxlint 1.97.0

A JS/TS linter.

- **Three JSDoc rules added**
  - `require-hyphen-before-param-description` — enforces a hyphen before parameter descriptions
  - `require-asterisk-prefix` — enforces an asterisk on each JSDoc line
  - `no-bad-blocks` — reports incorrect JSDoc comment openers
- `require-param` fixed to also check rest parameters, TypeScript parameter properties and tag names continued on the next line — if it is enabled, its wider checks may produce new warnings

Release notice: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Next.js 16.5.1

A server-rendering React framework.

- Fixed Go module verification failing for the bundled Next.js SDK
- Fixed the node-file-trace dependency install failing on Ubuntu 26.04
- Backported fixes to Go route diagnostics and proxy packaging
- The rest is documentation backports

Release notice: None

### Nuxt UI 4.13.2

A UI library.

- The prose components Accordion and Tabs, which render Markdown, now ignore components that arrive in untrusted `items`
- Attributes other than `items` are kept

Release notice: None

### Deno v2.9.9

A TypeScript runtime.

- Drops the TypeScript fork Deno maintained and runs on stock `typescript@6.0.3`
- `deno check` downloads a pinned native TypeScript compiler and uses it by default — the type checker changed, so new diagnostics may appear
- `deno sync-types` subcommand, which generates a stock TypeScript config, added as unstable
- The `deno.json` schema gained `deploy.buildTimeout` and `deploy.runtime.memoryLimit`
- Several permission fixes, such as requiring read permission to resolve source maps from disk and checking path permissions in fd-based `fstat` and `futimes`
- `export =` is now a type error when targeting ES modules (marked BREAKING)

Release notice: [Releases.md](https://github.com/denoland/deno/blob/main/Releases.md)

### FastAPI 0.168.0 · 0.167.0 · 0.166.0

A Python web framework.

- **0.166.0** — adds lifespan dependencies, which live for the startup-to-shutdown cycle of the app; the docs now show how to share one HTTP client with them
- **0.167.0** — `Annotated` dependencies can be put directly into `dependencies=` lists
- **0.168.0** — functions made with `@contextmanager` and `@asynccontextmanager` can be used as dependencies

Release notice: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Grafana 13.4.0 · 13.3.3 · 13.2.8 · 13.1.12 · 13.0.15 · 12.4.17

A metrics dashboard.

- **Security fixes (six lines)**
  - 13.4.0 — CVE-2026-88965
  - 13.3.3 and 13.2.8 — also CVE-2026-111006
  - 12.4.17 — additionally CVE-2026-89048
- **13.4.0**
  - The redesigned homepage is shown to all users
  - The new query editor (`queryEditorNext`) is GA (generally available)
  - Starred folders are enabled for everyone
  - Adds a `series_limit` option that fails Prometheus queries with too many series
  - Adds per-dashboard intervals in playlists
  - Adds infinite scrolling in the top direction in the logs panel
  - The Jaeger exporter and Jaeger text-map propagation are deprecated (scheduled for removal)
  - The displayed fields controls in log details are deprecated
- The `foldersAppPlatformAPI` and `provisioningFolderMetadata` feature toggles were removed — clean them up if they remain in your configuration

Release notice: [CHANGELOG.md](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Grafana Tempo v3.1.2 · v3.0.6 · v2.10.11

A distributed tracing backend.

- Security patches on three lines
- **v3.1.2**
  - Updates brotli, which allocated excessive memory when decompressing crafted streams (CVE-2026-111497)
  - Updates klauspost/compress, which panicked on crafted frames (CVE-2026-116591)
  - Updates go-jose (CVE-2026-116585 to 116587)
  - Updates the OpenTelemetry log SDK — attribute length limit bypass (CVE-2026-128085)
  - Updates `golang.org/x/net` and `x/crypto`
  - Built with Go 1.27.4
  - Fixes a race condition when status endpoints are read while user-configurable overrides reload
- The Tempo Operator moved to the `grafana-community` organization and is community maintained — update the repository address if you deploy with the Operator

Release notice: [CHANGELOG.md](https://github.com/grafana/tempo/blob/v3.1.2/CHANGELOG.md)

### Homebrew 7.0.21

A macOS package manager.

- `brew doctor` names the conflicts that block `brew link`
- `brew doctor` shows duplicate formula/cask warnings again
- `brew autoremove` shows how to restore the formulae it removed
- Casks check dependencies after the queued download
- macOS cask ZIPs are staged without moving each file
- Dependencies that kegs use without linking are kept
- Tap trust no longer changes during dry runs
- `brew bundle` reuses Go module version lookups and avoids crate downloads during checks

Release notice: None

### 🔺 Major Omarchy v4.6.1

An Arch Linux Hyprland setup.

- Reboots to UEFI settings when Secure Boot is off
- Drops dangling BootOrder entries before setting the boot order
- Guards the Btrfs fstab migration against empty writes
- Much per-laptop work, such as the ASUS ProArt P16, Zenbook A16 and Vivobook S 14, HP OmniBook, Snapdragon X2 devices and the T2 Mac fan curve
- Adds a workaround for Chromium crashing on older AMD GPUs
- Re-authenticates sudo when update authorization expires
- Carries over all SDDM autologin configs to greetd

Release notice: None

### React Native 0.89.0

A mobile app framework.

- `useAppState()` hook added — subscribes to whether the app is in the foreground or background
- On Android 13 and later `Text` accepts `lineBreak` and `wordBreak` props — they correspond to CSS `line-break` and `word-break`
- **Breaking**
  - `react-native/assets-registry` removed — use `AssetRegistry` from `react-native`
  - `react-native/community-cli-plugin` is no longer auto-detected — it must be listed in `devDependencies`
  - `plugin-transform-destructuring` is turned off in the Babel preset
  - Bridgeless is always enabled in the New Architecture — `DefaultNewArchitectureEntryPoint.bridgelessEnabled`, `fabricEnabled` and others on Android and the `bridgelessEnabled` initializers on iOS were removed
- `unstable_batchedUpdates` is marked deprecated
- Libraries that ship pre-generated JNI codegen fail to build until they regenerate it with 0.89's codegen
- On iOS, `RCTBridgeModule.h` now has nullability annotations — a Swift override of `constantsToExport` must be declared `-> [AnyHashable : Any]`
- With `USE_FRAMEWORKS` the `<cxxreact/...>` header paths need checking
- Community CLI 21.x is required

Release notice: [CHANGELOG.md](https://github.com/facebook/react-native/blob/main/CHANGELOG.md)

### Vite 8.4.2

A frontend build tool.

- CLI startup errors now show the name of the plugin they came from
- `@vitejs/devtools` 0.9 is allowed as a peer dependency
- Fixed the dependency scanner missing imports in Svelte components that use `#snippet`
- Native transform sourcemaps are skipped when `build.sourcemap` is false — builds are slightly faster

Release notice: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.3.3

A JavaScript framework.

- Fixed `resource.reload()` switching to idle on a params error
- Fixed a streaming resource getting stuck in the reloading state
- Fixed transformed values going out of sync after a reactive form reset
- Fixed the `valueAccessor` of `NgControl` being initialized late
- `httpResource` no longer passes `undefined` to its equality function
- `TransferState` is tree-shaken from the bundle when hydration is not used

Release notice: [CHANGELOG.md](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### ESLint 10.17.0

A JavaScript code analysis tool.

- `--fix` now skips autofixes for rules suppressed in the suppressions file — violations you postponed are not fixed by accident
- `no-proto` also reports `__proto__` in destructuring patterns
- **Fixed several cases where an autofix broke code**
  - ASI (automatic semicolon insertion) issues in `arrow-body-style`
  - The unsafe `eqeqeq` fix for `typeof` comparisons
  - `one-var` dropping TypeScript `declare`
  - A missing semicolon in `logical-assignment-operators`
- `--no-inline-config` and `--quiet` are now part of cache validity
- Config merging and token index handling are faster
- AST node type selectors now match case-insensitively — selectors in custom rules or `no-restricted-syntax` may match more than intended

Release notice: [CHANGELOG.md](https://github.com/eslint/eslint/blob/main/CHANGELOG.md)

### 🔺 Major Hono 5.0.2 · 4.13.26

A web framework for the edge.

- **5.0.0 (major)**
  - `hono` is published as ESM only and the CommonJS build is gone
  - Node.js 22.12 or later is required
  - The runtime adapters under `hono/<runtime>` moved to `@hono/*` packages
  - `hono/cloudflare-pages` was removed without a replacement
  - A string or plain object thrown from a handler is wrapped in an `Error` and sent to `onError`
  - `c.json(undefined)` throws a `TypeError` instead of returning an empty body
  - `c.req.json()` returns `unknown` instead of `any`
  - Signed cookies now sign the cookie name together with the value — signed cookies issued by v4 fail verification in v5 and are treated as missing
  - Wildcard `*` matching follows the same rules in every router
  - With TypeScript, `moduleResolution` must be changed to `bundler`, `node16` or `nodenext`
  - Deprecated features such as `app.fire()`, `app.mount()` and `req.routePath` were removed
- **5.0.1 · 5.0.2** — router fixes, such as rejecting certain regex parameters and a parameter named `__proto__`, and AWS Lambda adapter fixes
- **5.0.2 · 4.13.25** — include commits that appear to be fixes merged from a private security advisory

Release notice: [docs/MIGRATION.md](https://github.com/honojs/hono/blob/main/docs/MIGRATION.md)

### Kubernetes v1.37.4 · v1.36.8 · v1.35.12

A container orchestration tool.

- **v1.37.4 · v1.36.8** — update `golang.org/x/net` to v0.62.0 and `golang.org/x/text` to v0.43.0 to address CVE-2026-78663 and related vulnerabilities (v1.37.4 also names CVE-2026-78661 and CVE-2026-97045)
- The client-go metadata client now rejects namespace and name values that are not valid path segments
- The kube-controller-manager garbage collector no longer follows redirects
- Fixed a bug since 1.34 in DRA (dynamic resource allocation) where a ResourceClaim with admin access blocked a later ResourceClaim in the same pod
- Fixed false pod rejections on nodes registered by external controllers
- Fixed the safety of evaluating a parsed JSONPath template from multiple goroutines
- **v1.35.12** — additionally lets kubelet recover from corrupted subpath mount points

Release notice: [CHANGELOG-1.37.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md) · [CHANGELOG-1.36.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.36.md) · [CHANGELOG-1.35.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.35.md)

### React Router 8.5.4

A React routing library.

- Fixed navigations stuck in a `loading` state with an `Expected fetcher` error after a fetcher redirect
- Fixed a redirect from a fetcher's loader during `revalidate()` never completing
- `shouldRevalidate` now receives the fetcher submission (`formMethod`/`formData`) through consecutive redirects
- A 307/308 from a loader after a submission redirect no longer re-submits that submission to the target but loads it with a `GET`
- An absolute child route path that shares only a string prefix with its parent path (for example `/users` nested under `/user`) is no longer silently matched and now throws the documented error

Release notice: [packages/react-router/CHANGELOG.md](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Rspack 2.3.7

A web bundler.

- CSS Modules scoping fixed for `!important`, `var(... from ...)`, the grid shorthand, and `customIdents` and `dashedIdents` — class name scoping may change
- Calls to known pure globals and single-level ESM namespace member access are treated as side-effect-free, which improves tree shaking
- Module Federation can now provide a shared package that declares no version
- The stylesheet loading runtime is trimmed when HMR is disabled

Release notice: None

### Spring Tools 5.5.0

Coding tools for Spring.

- **Logical structure view**
  - Shows changed elements as a diff against a git baseline
  - Includes elements from project dependencies (also for Modulith projects)
  - Shows the number of included dependencies
- **Validation**
  - Warns about unresolved `${...}` placeholders in `application.properties`, `application.yml` and annotation attributes — the check is newly enabled, so existing projects may show more warnings
  - Adds validation for `@ModelAttribute`
  - Adds a preference to pick the SQL dialect used to validate native `@Query` statements
- Fixed the IDE hanging after saving files in large multi-root workspaces
- Fixed the structure view running out of memory when many projects share one git repository

Release notice: [vscode-spring-boot/CHANGELOG.md](https://github.com/spring-projects/spring-tools/blob/5.5.0.RELEASE/vscode-extensions/vscode-spring-boot/CHANGELOG.md)

### Argo CD v3.6.6 · v3.5.12 · v3.4.18

A Kubernetes deployment tool.

- ApplicationSet now admits one application when `maxUpdate` is negative
- Helm's Azure ACR workload identity auth uses the configured proxy
- Fixed the two-level cache not refreshing TTLs when it skips identical writes
- Fixed cache keys not being rewritten after Redis loses its data
- A grace window was added so that a transient HPA metric failure is not treated as unhealthy right away
- **v3.6.6** — additionally fixes negated namespaces not being applied to project destinations selected by name

Release notice: None

### Biome 2.6.11

A frontend toolchain.

- **Six nursery (experimental) rules added**
  - `noUnsafeMemberAccess` — reports property accesses on values typed as `any`
  - `useAwaitInsteadOfThen` — suggests `await` instead of `.then()` and `.catch()` inside functions
  - `useSetHas` — reports arrays that should become a `Set` when `includes()` is called on them repeatedly
  - `useConsistentGenericConstructors` — requires generic type arguments to be written in one place
  - `usePromiseParamNames` — checks the parameter names of the `new Promise()` callback
  - `usePackageJsonValidOs` — checks the `os` field of `package.json`
- `biome migrate` now also loads JavaScript configuration files that export a promise

Release notice: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Flutter 3.50.3

A native app framework.

- Fixed an intermittent crash on app lifecycle changes when using `toImageSync()` with Impeller OpenGLES on Android
- Fixed `Image.toByteData` after `Picture.toImage` returning blank or partly drawn pixels on Impeller/Vulkan
- Fixed content filling only part of the window with display scaling on Linux Wayland
- Fixed a Material `Slider` inside a route or dialog freezing the accessibility tree
- An Android build failure is no longer misreported as a Java/Gradle incompatibility when the Gradle `distributionUrl` contains a hyphen

Release notice: [CHANGELOG.md](https://github.com/flutter/flutter/blob/3.50.3/CHANGELOG.md)

### Go go1.27.5 · go1.26.12

A programming language.

- Fixed excessive memory allocation in MIME media type decoding and `mime/multipart`
- Fixed O(N²) behavior in HTTP/2 trailer deduplication
- Fixed repeated error allocation in `encoding/json` (1.27)
- `cmd/go` now requires an ML-DSA signature alongside Ed25519 for sum.golang.org
- `crypto/tls` sends P-384 as the second default key share
- `crypto/tls` adds the `tlskex` and `tlsauth` GODEBUG settings
- Fixed a few incorrect loop-related compiler optimizations
- Fixed `net/http` using HTTP/2 for proxy connections

Release notice: None

### Gradle 9.9.4 · 8.14.9

A Java build tool.

- **Two security vulnerabilities fixed (both lines)**
  - Code injection in Kotlin DSL plugin accessors (GHSA-586q-8676-p43g, 9.3 Critical)
  - The repository content filter `includeModule` matching by regular expression (GHSA-882j-w269-vr32, 8.9 High) — the filter result may change if you passed values that behaved like regular expressions
- **Bundled dependencies with known vulnerabilities upgraded**
  - Apache Commons Codec 1.23.0 (CVE-2026-119078)
  - Apache MINA SSHD 2.20.1 (four CVEs including CVE-2026-94002)
  - dd-plist 1.31
- **8.14.9**
  - Backports the fix for Gradle failing to start when `GRADLE_USER_HOME` is on an ImDisk RAM disk
  - Improves an obscure error message shown when the wrong Java version is used

Release notice: [9.9.4 notes.md](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/release/notes.md) · [8.14.9 notes.md](https://github.com/gradle/gradle/blob/v8.14.9/platforms/documentation/docs/src/docs/release/notes.md)

### Lima v2.3.1

A tool for Linux virtual machines.

- The host agent reconnects to the guest agent sooner right after start and retries requirement checks sooner
- The guest agent detects TCP ports that are bound but not listening (Podman v6)
- ssh is reconnected after restoring a snapshot of a running instance
- Fixed a race condition and a send on a closed channel in the QEMU driver
- Fixed a nil pointer dereference under Rosetta
- Fixed spinning when `Accept` keeps failing
- The bundled nerdctl was updated to v2.4.3

Release notice: None

### ollama v0.40.22

A tool for running open models locally.

- The API, the desktop app and the MLX runner now report chat and generate streams that did not arrive in full as incomplete — a stream that used to end silently when cut off may now be reported as an error
- **MLX runner**
  - Honors stop sequences
  - Faster batched decoding
  - Expires unused disk caches
- DeepSeek V4.1 Flash added
- The OpenAI-compatible API keeps assistant text in responses with tool calls
- A server fix recovers panics in the pull and push handlers

Release notice: None

### Rolldown 1.5.0

A JS/TS bundler.

- Dev mode switched to pull-based HMR delivery and lazy compilation (marked BREAKING) — tools that use Rolldown's dev mode API directly need to adapt to the new HMR delivery
- Source phase imports of `.wasm` files and external modules are supported
- The source phase is passed to the resolve hooks and the plugin context
- `experimentalInlineCommonChunks` was renamed to `inlineChunks`
- `inlineChunks.maxDuplicatedSize` defaults to 50 KiB
- `experimental.onDemandWrapping` is exposed
- Many output correctness fixes, such as preserving dynamic import namespace identity, handling `{ __proto__ }` when its binding is renamed, and resolving `cjs.default.x` after a default import from CJS

Release notice: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### 🔺 Major Storybook 11.0.5

A UI component development tool.

- **Speed improvements**
  - In large projects the dev server's freeze after a file edit dropped from 39 s to 2.2 s
  - The dev server starts without waiting for the composed refs check and the update check
  - Sizing the docgen worker's heap from the machine cut a build from 95.6 s to 58.2 s
- The manager chunk directory was renamed to `sb-manager-chunks` to fix a 404 on GitHub Pages
- Adds a `typescript.docgenTsconfig` option to select the tsconfig of server docgen
- Adds an automigration for the removed `viewport.defaultViewport` parameter
- CSS transitions are now instant while animations are paused in tests

Release notice: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Valkey 9.2.2 · 9.1.5 · 9.0.9 · 8.1.13 · 8.0.14 · 7.2.17

A key/value store.

- 9.2.2 and 9.1.5 are marked with upgrade urgency SECURITY
- **Eight CVEs fixed**
  - A use-after-free when `RESTORE` loads a hash with a duplicate expired field (CVE-2026-125940)
  - A heap buffer overflow on arguments over 4 GiB reachable through `FUNCTION RESTORE` (CVE-2026-125941)
  - Two memory errors in the script debugger (CVE-2026-125939, CVE-2026-125943)
  - Sentinel hello messages disclosing the primary's password and redirecting monitoring to an attacker address (CVE-2026-125944)
  - Sentinel configuration injection through a newline (CVE-2026-125945)
  - An integer overflow in the `HSETEX` field count (CVE-2026-125946)
  - A use-after-free when a function calls `CLUSTER REPLICATE NO ONE` (CVE-2026-125947)
- Many bug fixes, such as replicas and the AOF diverging from the primary and crashes in cluster mode
- **9.2.2** — the server now refuses to start with a `nodes.conf` that contains a replicaof cycle

Release notice: [9.2.2 00-RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.2.2/00-RELEASENOTES) · [9.1.5 00-RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.1.5/00-RELEASENOTES)

### Vue Router 5.7.1 · 5.7.0

A Vue.js routing library.

- **5.7.0 (breaking changes to experimental APIs)**
  - The default key for scroll restoration changed from `to.path + to.hash` to a value that includes the history entry key
  - The type of optional query params without a default now includes `null`
  - A parser used with `format: 'array'` must not throw for `[]`
  - Data loaders require `@pinia/colada@^2.0.2`
  - `refetchOnMount` defaults to `false` in colada loaders
- **5.7.0 (new features)**
  - Page tree builder
  - `EditableTree.insertFile()`
  - Experimental `createDynamicResolver` and `createNavigationHistory`
  - SSR hydration in `RouterView` for Vapor mode
- **5.7.1**
  - Adds `RouterHistory` back to the classic Router types
  - Skips unplugin transform sourcemaps when builds don't emit them

Release notice: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## Wrapping Up

pnpm started warning in 12.28.0 about settings that pnpm 13 will not read, so it is worth cleaning up `pnpm-workspace.yaml` before 13 arrives. Grafana 13.4.0 marked the Jaeger exporter and text-map propagation as deprecated, so if you export traces in the Jaeger format, prepare an alternative.
