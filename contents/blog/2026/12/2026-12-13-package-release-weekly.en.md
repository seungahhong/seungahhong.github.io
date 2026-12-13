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

The period is 2026-12-06 to 2026-12-13 (KST). Versions already covered in the previous post (2026-12-06), such as ClickHouse v26.8.56.12-lts and Turborepo 2.11.14, are not repeated. We confirmed new changes in 35 of the 87 tracked packages. As in the previous post, ClickHouse covers only the LTS line.

This week again we could not read GitHub release pages, so for packages that have a CHANGELOG or release notes inside the repository we read that file. Zed, Electron, Next.js, Nuxt UI, Homebrew, Omarchy, Rspack, Argo CD, Go, Lima and ollama have no readable release notes, so we summarized them from the change history (commit titles) up to the new tag. These packages are marked `None` under `Release notice`, and because the summary is based on the change history alone, we could not confirm whether they contain breaking changes (changes that require you to modify existing code).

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

**What changed** — Three LTS (long-term support) lines shipped security releases on the same day. Four fixes are rated High: a `FileHandle` being released during in-flight HTTP/2 reads (CVE-2026-143941), `authorized` not being reset on TLS renegotiation (CVE-2026-143942), verification of bracketed IPv6 server identities (CVE-2026-143943), and prompts appearing while parsing public PEM (CVE-2026-143948). On top of those come Medium and Low fixes such as TLS session resumption, CRL application and the handling of an empty `ca` list, HTTP/2 termination detection after GOAWAY and memory retention, redaction of credentials in unparsable proxy URLs, and a check of the heap snapshot destination in the permission model (CVE-2026-123873, Low), for 17 in total on the 26 line (16 on the 24 line, 15 on the 22 line). OpenSSL 3.5.10, llhttp 9.5.0 and undici were updated as well.

**What to check when upgrading** — If your service runs its own TLS or HTTP/2 server, we recommend moving to this version of your LTS line right away. Many of the fixes make TLS verification stricter, so if your code uses an empty `ca` list, PSK or external sessions, check that connections still work.

Release notice: [CHANGELOG_V26.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.15.0) · [CHANGELOG_V24.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V24.md#24.24.0) · [CHANGELOG_V22.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V22.md#22.24.0)

### astro 7.5.1 · 7.5.0

A JavaScript web framework.

**What changed** — 7.5.0 is a minor release. A new `serverIslands.routePrefix` option changes the path prefix of server island requests, so when several Astro apps share one domain, the path tells which app a request belongs to. The server code generated by `astro build` no longer contains absolute paths from the build machine, so a `dist/` built in CI can be moved to another server or another operating system and run there. Two experimental features were added: `experimental.collectionMetadata`, which finds collections without knowing their names, and keeping build-time content collections in a storage driver such as SQLite. It also fixes `<ClientRouter />` writing to the browser history on every scroll, which could make internal links stop working for 10 seconds in Safari, and the `file()` loader passing on an empty collection when its data file could not be parsed. 7.5.1 is a patch that fixes `astro dev --background` failing to start when `--root` is a relative path.

**What to check when upgrading** — When you deploy relocated build output, keep `node_modules/` next to `dist/`. If a data file of the `file()` loader is broken, `astro build` now fails, so check the build log.

Release notice: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.63.7-lts

A columnar database.

**What changed** — The 26.8 LTS line received a backport patch every day, seven over the week. On the access control side, credentials in URLs and connection strings are now masked the same way in query logs, server logs, error messages, `EXPLAIN` and system tables; functions such as `dictHas` and `dictGetHierarchy` check the privilege during query analysis as `dictGet` does; and `KeeperMap` always appends the root path to `keeper_map_path_prefix`, so a table can no longer use arbitrary Keeper nodes. Server crashes were fixed in a `JOIN` that spills to disk, in deeply nested queries and when loading vector similarity indexes on inactive parts, along with wrong results when a `WHERE` predicate was pushed to the other side of a `JOIN` whose keys have different types. The last patch updates the base image of the distroless Docker images for glibc CVE-2026-136270.

**What to check when upgrading** — `enable_block_number_column` and `enable_block_offset_column` can now be set only when the table is created, and `RESTORE` into a MergeTree table with `table_readonly = 1` is rejected. `output_format_compression_level` no longer changes the HTTP response compression level, so check it if you relied on that setting for HTTP compression.

Release notice: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.32.0

A code editor.

**What changed** — This is the first stable release of the 1.32 line. On the Git side, the solo diff view can show only staged or only unstaged changes, tab reuse and multi-selection in file diffs were improved, and the Git panel always renders its tab bar. The Linux sandbox gained negation patterns, and the debugger keeps Chrome open when debug targets exit. Fixes include GPU sprite atlas memory leaks for images and animations, inlay hints duplicating when a language server restarts, and buffers not being reopened in language servers when their worktree root moves. This is a selection from the commits on the 1.32 branch.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes.

Release notice: None

### pnpm 12.29.0 · 12.28.0

A Node.js package manager.

**What changed** — In 12.29.0, `pnpm install --filter ".>eslint"` names direct dependencies and installs only those from the lockfile, so a CI job can fetch just the tools it needs. A `crate:` entry in `devDependencies` builds the executables of a Rust crate and links them into `node_modules/.bin`, `rustup@tool:*` installs rustup itself as a tool, and `dependenciesMeta.<name>.optional` marks a dependency optional in any dependency group. 12.28.0 supports global installs of `aqua:` and `gh-release:` tools (`pnpm add -g`) and warns, with what to use instead, about settings in `pnpm-workspace.yaml` that pnpm 13 will not read (`auditConfig`, `peerDependencyRules`, `updateConfig` and others). On the security side, it fixes a stack overflow that crafted JSON, such as a malicious registry response, could trigger by bypassing the nesting limit (RUSTSEC-2026-0650), and the default reporter now strips control characters from project paths so that a directory name cannot manipulate the install output. The maintenance lines 11.29.1 and 10.34.10 were released in the same week, but we could not confirm their changes.

**What to check when upgrading** — After moving to 12.28.0, migrate the settings that trigger warnings before pnpm 13. An install that fails with `ERR_PNPM_PEER_DEP_ISSUES` under `strictPeerDependencies` no longer saves `pnpm-lock.yaml`.

Release notice: [pnpm@12.29.0](https://github.com/pnpm/pnpm/blob/v12.29.0/.changeset/changelogs/pnpm%4012.29.0.md) · [pnpm@12.28.0](https://github.com/pnpm/pnpm/blob/v12.28.0/.changeset/changelogs/pnpm%4012.28.0.md)

### 🔺 Major Electron 45.7.0 · 44.12.2 · 43.9.2

A desktop app platform.

**What changed** — 45.7.0 brings in 84 selected fixes from ANGLE, Chromium, Dawn, ICU, Skia, V8 and WebRTC, and switches the source hash of the V8 code cache to BoringSSL. The 45 and 44 lines restore Ctrl+C handling for the browser process on Windows. The change history of 44.12.2 consisted of that fix and internal patch cleanup, and 43.9.2 contained internal patch cleanup only.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes. The 45 line is a major version above the baseline (44), so check the changes in 45.0.0 separately.

Release notice: None

### Oxlint 1.97.0

A JS/TS linter.

**What changed** — Three JSDoc rules were added. `require-hyphen-before-param-description` enforces a hyphen before parameter descriptions, `require-asterisk-prefix` enforces an asterisk on each JSDoc line, and `no-bad-blocks` reports incorrect JSDoc comment openers. `require-param` was fixed to also check rest parameters, TypeScript parameter properties and tag names continued on the next line.

**What to check when upgrading** — If `require-param` is enabled, its wider checks may produce new warnings.

Release notice: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Next.js 16.5.1

A server-rendering React framework.

**What changed** — A small patch that polishes the experimental Go support of 16.5.0. It fixes Go module verification failing for the bundled Next.js SDK and the node-file-trace dependency install failing on Ubuntu 26.04, and backports fixes to Go route diagnostics and proxy packaging. The rest is documentation backports.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes. The scope is narrow, so it looks like a low-risk upgrade if you are on 16.5.0.

Release notice: None

### Nuxt UI 4.13.2

A UI library.

**What changed** — A patch with two fixes to the prose components that render Markdown. Accordion and Tabs now ignore components that arrive in untrusted `items`, and keep attributes other than `items`. Judging by the commit titles, the fix is meant to stop externally supplied content from rendering arbitrary components.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes. If your service renders user-written Markdown with the prose components, we recommend upgrading.

Release notice: None

### Deno v2.9.9

A TypeScript runtime.

**What changed** — This is the first release since October, and type checking changed substantially. Deno drops the TypeScript fork it maintained and runs on stock `typescript@6.0.3`, and `deno check` downloads a pinned native TypeScript compiler and uses it by default. A `deno sync-types` subcommand that generates a stock TypeScript config was added as unstable, and the `deno.json` schema gained `deploy.buildTimeout` and `deploy.runtime.memoryLimit`. There are also several permission fixes, such as requiring read permission to resolve source maps from disk and checking path permissions in fd-based `fstat` and `futimes`.

**What to check when upgrading** — `export =` is now a type error when targeting ES modules (marked BREAKING). Because the type checker changed, run `deno check` once after upgrading to see whether new diagnostics appear.

Release notice: [Releases.md](https://github.com/denoland/deno/blob/main/Releases.md)

### FastAPI 0.168.0 · 0.167.0 · 0.166.0

A Python web framework.

**What changed** — Three dependency injection features arrived over three days. 0.166.0 added lifespan dependencies, which live for the startup-to-shutdown cycle of the app, and the docs now show how to share one HTTP client with them. 0.167.0 lets you put `Annotated` dependencies directly into `dependencies=` lists, and 0.168.0 lets you use functions made with `@contextmanager` and `@asynccontextmanager` as dependencies.

**What to check when upgrading** — This release can be applied as is.

Release notice: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Grafana 13.4.0 · 13.3.3 · 13.2.8 · 13.1.12 · 13.0.15 · 12.4.17

A metrics dashboard.

**What changed** — Six lines were released on the same day with security fixes. 13.4.0 fixes CVE-2026-88965, 13.3.3 and 13.2.8 also fix CVE-2026-111006, and 12.4.17 additionally fixes CVE-2026-89048. The CHANGELOG lists only the CVE numbers, so we could not confirm what the risk was. 13.4.0 is a minor release: the redesigned homepage is shown to all users, the new query editor (`queryEditorNext`) is GA (generally available), and starred folders are enabled for everyone. It also adds a `series_limit` option that fails Prometheus queries with too many series, per-dashboard intervals in playlists, and infinite scrolling in the top direction in the logs panel.

**What to check when upgrading** — In 13.4.0 the Jaeger exporter and Jaeger text-map propagation are deprecated (scheduled for removal), as are the displayed fields controls in log details. The `foldersAppPlatformAPI` and `provisioningFolderMetadata` feature toggles were removed, so clean them up if they remain in your configuration.

Release notice: [CHANGELOG.md](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Grafana Tempo v3.1.2 · v3.0.6 · v2.10.11

A distributed tracing backend.

**What changed** — Security patches were released on three lines. 3.1.2 updates brotli, which allocated excessive memory when decompressing crafted streams (CVE-2026-111497), klauspost/compress, which panicked on crafted frames (CVE-2026-116591), go-jose (CVE-2026-116585 to 116587), the OpenTelemetry log SDK with its attribute length limit bypass (CVE-2026-128085), and `golang.org/x/net` and `x/crypto`, and it is built with Go 1.27.4. It also fixes a race condition when status endpoints are read while user-configurable overrides reload. We did not read the CHANGELOGs of 3.0.6 and 2.10.11 separately.

**What to check when upgrading** — The Tempo Operator moved to the `grafana-community` organization and is community maintained. If you deploy with the Operator, update the repository address.

Release notice: [CHANGELOG.md](https://github.com/grafana/tempo/blob/v3.1.2/CHANGELOG.md)

### Homebrew 7.0.21

A macOS package manager.

**What changed** — Two patches (7.0.20 and 7.0.21) carry about 80 commits. `brew doctor` names the conflicts that block `brew link` and shows duplicate formula/cask warnings again, and `brew autoremove` shows how to restore the formulae it removed. Casks check dependencies after the queued download, and macOS cask ZIPs are staged without moving each file. Dependencies that kegs use without linking are kept, tap trust no longer changes during dry runs, and `brew bundle` reuses Go module version lookups and avoids crate downloads during checks.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes.

Release notice: None

### 🔺 Major Omarchy v4.6.1

An Arch Linux Hyprland setup.

**What changed** — A hardware and boot fix patch after 4.6.0. It reboots to UEFI settings when Secure Boot is off, drops dangling BootOrder entries before setting the boot order, and guards the Btrfs fstab migration against empty writes. Much of it is per-laptop work, such as the ASUS ProArt P16, Zenbook A16 and Vivobook S 14, HP OmniBook, Snapdragon X2 devices and the T2 Mac fan curve, and there is a workaround for Chromium crashing on older AMD GPUs. It re-authenticates sudo when update authorization expires, and carries over all SDDM autologin configs to greetd.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes. The 4 line is a major version above the baseline (3.8).

Release notice: None

### React Native 0.89.0

A mobile app framework.

**What changed** — A `useAppState()` hook subscribes to whether the app is in the foreground or background, and on Android 13 and later `Text` accepts `lineBreak` and `wordBreak` props, which correspond to CSS `line-break` and `word-break`. There are many breaking items. `react-native/assets-registry` was removed, so use `AssetRegistry` from `react-native`; `react-native/community-cli-plugin` is no longer auto-detected and must be listed in `devDependencies`; and `plugin-transform-destructuring` is turned off in the Babel preset. In the New Architecture bridgeless is always enabled, so `DefaultNewArchitectureEntryPoint.bridgelessEnabled`, `fabricEnabled` and others on Android and the `bridgelessEnabled` initializers on iOS were removed, and `unstable_batchedUpdates` is marked deprecated. 0.88.2 was released in the same week, but the CHANGELOG has no entry for it, so we could not confirm its contents.

**What to check when upgrading** — Libraries that ship pre-generated JNI codegen fail to build until they regenerate it with 0.89's codegen. On iOS, `RCTBridgeModule.h` now has nullability annotations, so a Swift override of `constantsToExport` must be declared `-> [AnyHashable : Any]`, and with `USE_FRAMEWORKS` you need to check the `<cxxreact/...>` header paths. Community CLI 21.x is required.

Release notice: [CHANGELOG.md](https://github.com/facebook/react-native/blob/main/CHANGELOG.md)

### Vite 8.4.2

A frontend build tool.

**What changed** — CLI startup errors now show the name of the plugin they came from, and `@vitejs/devtools` 0.9 is allowed as a peer dependency. The dependency scanner no longer misses imports in Svelte components that use `#snippet`, and builds are slightly faster because native transform sourcemaps are skipped when `build.sourcemap` is false.

**What to check when upgrading** — This release can be applied as is.

Release notice: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.3.3

A JavaScript framework.

**What changed** — A bug-fix patch. It fixes `resource.reload()` switching to idle on a params error and a streaming resource getting stuck in the reloading state, as well as transformed values going out of sync after a reactive form reset and the `valueAccessor` of `NgControl` being initialized late. `httpResource` no longer passes `undefined` to its equality function, and `TransferState` is tree-shaken from the bundle when hydration is not used.

**What to check when upgrading** — This release can be applied as is.

Release notice: [CHANGELOG.md](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### ESLint 10.17.0

A JavaScript code analysis tool.

**What changed** — `--fix` now skips autofixes for rules suppressed in the suppressions file, so violations you postponed are not fixed by accident. `no-proto` also reports `__proto__` in destructuring patterns. Several cases where an autofix broke code were fixed: ASI (automatic semicolon insertion) issues in `arrow-body-style`, the unsafe `eqeqeq` fix for `typeof` comparisons, `one-var` dropping TypeScript `declare`, and a missing semicolon in `logical-assignment-operators`. `--no-inline-config` and `--quiet` are now part of cache validity, and config merging and token index handling are faster.

**What to check when upgrading** — AST node type selectors now match case-insensitively, so check that selectors in custom rules or `no-restricted-syntax` do not match more than intended.

Release notice: [CHANGELOG.md](https://github.com/eslint/eslint/blob/main/CHANGELOG.md)

### 🔺 Major Hono 5.0.2 · 4.13.26

A web framework for the edge.

**What changed** — Major version 5.0.0 was released. `hono` is published as ESM only, the CommonJS build is gone, and Node.js 22.12 or later is required. The runtime adapters under `hono/<runtime>` moved to `@hono/*` packages, and `hono/cloudflare-pages` was removed without a replacement. A string or plain object thrown from a handler is wrapped in an `Error` and sent to `onError`, `c.json(undefined)` throws a `TypeError` instead of returning an empty body, and `c.req.json()` returns `unknown` instead of `any`. Signed cookies now sign the cookie name together with the value, and wildcard `*` matching follows the same rules in every router. 5.0.1 and 5.0.2 carry router fixes, such as rejecting certain regex parameters and a parameter named `__proto__`, and AWS Lambda adapter fixes. 5.0.2 and 4.13.25 include commits that appear to be fixes merged from a private security advisory, but we could not confirm their contents or CVE numbers.

**What to check when upgrading** — Signed cookies issued by v4 fail verification in v5 and are treated as missing, so if you use signed cookies for login sessions or similar, you need a transition plan. With TypeScript, change `moduleResolution` to `bundler`, `node16` or `nodenext`, and because deprecated features such as `app.fire()`, `app.mount()` and `req.routePath` were removed, follow the migration guide. If you stay on the 4 line, move to 4.13.26.

Release notice: [docs/MIGRATION.md](https://github.com/honojs/hono/blob/main/docs/MIGRATION.md)

### Kubernetes v1.37.4 · v1.36.8 · v1.35.12

A container orchestration tool.

**What changed** — Regular patches on three lines. 1.37.4 and 1.36.8 update `golang.org/x/net` to v0.62.0 and `golang.org/x/text` to v0.43.0 to address CVE-2026-78663 and related vulnerabilities (1.37.4 also names CVE-2026-78661 and CVE-2026-97045). The client-go metadata client now rejects namespace and name values that are not valid path segments, and the kube-controller-manager garbage collector no longer follows redirects. Fixes include a bug since 1.34 in DRA (dynamic resource allocation) where a ResourceClaim with admin access blocked a later ResourceClaim in the same pod, false pod rejections on nodes registered by external controllers, and the safety of evaluating a parsed JSONPath template from multiple goroutines. 1.35.12 additionally lets kubelet recover from corrupted subpath mount points.

**What to check when upgrading** — This release can be applied as is.

Release notice: [CHANGELOG-1.37.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md) · [CHANGELOG-1.36.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.36.md) · [CHANGELOG-1.35.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.35.md)

### React Router 8.5.4

A React routing library.

**What changed** — A patch for bugs where fetchers and redirects interact. It fixes navigations stuck in a `loading` state with an `Expected fetcher` error after a fetcher redirect, and a redirect from a fetcher's loader during `revalidate()` never completing. `shouldRevalidate` now receives the fetcher submission (`formMethod`/`formData`) through consecutive redirects, and a 307/308 from a loader after a submission redirect no longer re-submits that submission to the target but loads it with a `GET`.

**What to check when upgrading** — An absolute child route path that shares only a string prefix with its parent path (for example `/users` nested under `/user`) is no longer silently matched and now throws the documented error. If you have such route definitions, fix them before upgrading.

Release notice: [packages/react-router/CHANGELOG.md](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Rspack 2.3.7

A web bundler.

**What changed** — A patch centered on CSS Modules fixes and performance. Scoping was fixed for `!important`, `var(... from ...)`, the grid shorthand, and `customIdents` and `dashedIdents`. Calls to known pure globals and single-level ESM namespace member access are treated as side-effect-free, which improves tree shaking. Module Federation can now provide a shared package that declares no version, and the stylesheet loading runtime is trimmed when HMR is disabled.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes. CSS Modules class name scoping may change, so check your styles once after upgrading.

Release notice: None

### Spring Tools 5.5.0

Coding tools for Spring.

**What changed** — The logical structure view grew considerably. It shows changed elements as a diff against a git baseline, includes elements from project dependencies (also for Modulith projects), and shows the number of included dependencies. On the validation side, it warns about unresolved `${...}` placeholders in `application.properties`, `application.yml` and annotation attributes, and adds validation for `@ModelAttribute` and a preference to pick the SQL dialect used to validate native `@Query` statements. It fixes the IDE hanging after saving files in large multi-root workspaces, and the structure view running out of memory when many projects share one git repository.

**What to check when upgrading** — The placeholder check is newly enabled, so existing projects may show more warnings. Otherwise this release can be applied as is.

Release notice: [vscode-spring-boot/CHANGELOG.md](https://github.com/spring-projects/spring-tools/blob/5.5.0.RELEASE/vscode-extensions/vscode-spring-boot/CHANGELOG.md)

### Argo CD v3.6.6 · v3.5.12 · v3.4.18

A Kubernetes deployment tool.

**What changed** — Each of the three lines received two patches on the same day. ApplicationSet now admits one application when `maxUpdate` is negative, Helm's Azure ACR workload identity auth uses the configured proxy, and fixes landed for the two-level cache not refreshing TTLs when it skips identical writes and for cache keys not being rewritten after Redis loses its data. A grace window was added so that a transient HPA metric failure is not treated as unhealthy right away. 3.6.6 additionally fixes negated namespaces not being applied to project destinations selected by name.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes. If you restrict deployment destinations with negated namespaces in an AppProject, we recommend moving the 3.6 line to this patch.

Release notice: None

### Biome 2.6.11

A frontend toolchain.

**What changed** — Six nursery (experimental) rules were added: `noUnsafeMemberAccess`, which reports property accesses on values typed as `any`; `useAwaitInsteadOfThen`, which suggests `await` instead of `.then()` and `.catch()` inside functions; `useSetHas`, which reports arrays that should become a `Set` when `includes()` is called on them repeatedly; `useConsistentGenericConstructors`, which requires generic type arguments to be written in one place; `usePromiseParamNames`, which checks the parameter names of the `new Promise()` callback; and `usePackageJsonValidOs`, which checks the `os` field of `package.json`. `biome migrate` now also loads JavaScript configuration files that export a promise.

**What to check when upgrading** — Nursery rules only run when enabled, so this release can be applied as is.

Release notice: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Flutter 3.50.3

A native app framework.

**What changed** — A hotfix for the stable channel. It fixes an intermittent crash on app lifecycle changes when using `toImageSync()` with Impeller OpenGLES on Android, and `Image.toByteData` after `Picture.toImage` returning blank or partly drawn pixels on Impeller/Vulkan. It also fixes content filling only part of the window with display scaling on Linux Wayland, and a Material `Slider` inside a route or dialog freezing the accessibility tree. An Android build failure is no longer misreported as a Java/Gradle incompatibility when the Gradle `distributionUrl` contains a hyphen.

**What to check when upgrading** — This release can be applied as is.

Release notice: [CHANGELOG.md](https://github.com/flutter/flutter/blob/3.50.3/CHANGELOG.md)

### Go go1.27.5 · go1.26.12

A programming language.

**What changed** — Regular patches on two release branches. They fix excessive memory allocation in MIME media type decoding and `mime/multipart`, O(N²) behavior in HTTP/2 trailer deduplication, and repeated error allocation in `encoding/json` (1.27); judging by the commit titles, these address resource exhaustion through input. We could not confirm CVE numbers. `cmd/go` now requires an ML-DSA signature alongside Ed25519 for sum.golang.org, and `crypto/tls` sends P-384 as the second default key share and adds the `tlskex` and `tlsauth` GODEBUG settings. A few incorrect loop-related compiler optimizations were fixed, as was `net/http` using HTTP/2 for proxy connections.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes. If you run an HTTP server that takes external input, we recommend moving to the patch of your line.

Release notice: None

### Gradle 9.9.4 · 8.14.9

A Java build tool.

**What changed** — Both lines fix two security vulnerabilities: code injection in Kotlin DSL plugin accessors (GHSA-586q-8676-p43g, 9.3 Critical) and the repository content filter `includeModule` matching by regular expression (GHSA-882j-w269-vr32, 8.9 High). Bundled dependencies with known vulnerabilities were upgraded as well: Apache Commons Codec 1.23.0 (CVE-2026-119078), Apache MINA SSHD 2.20.1 (four CVEs including CVE-2026-94002) and dd-plist 1.31. 8.14.9 also backports the fix for Gradle failing to start when `GRADLE_USER_HOME` is on an ImDisk RAM disk, and improves an obscure error message shown when the wrong Java version is used.

**What to check when upgrading** — These are high-severity fixes, so we recommend moving to this patch of your line. If you passed values to `includeModule` that behaved like regular expressions, the filter result may change.

Release notice: [9.9.4 notes.md](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/release/notes.md) · [8.14.9 notes.md](https://github.com/gradle/gradle/blob/v8.14.9/platforms/documentation/docs/src/docs/release/notes.md)

### Lima v2.3.1

A tool for Linux virtual machines.

**What changed** — A patch that collects fixes after 2.3.0. The host agent reconnects to the guest agent sooner right after start and retries requirement checks sooner. The guest agent detects TCP ports that are bound but not listening (Podman v6), and ssh is reconnected after restoring a snapshot of a running instance. It fixes a race condition and a send on a closed channel in the QEMU driver, a nil pointer dereference under Rosetta, and spinning when `Accept` keeps failing. The bundled nerdctl was updated to v2.4.3.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes.

Release notice: None

### ollama v0.40.22

A tool for running open models locally.

**What changed** — The handling of response streams that are cut off midway changed. The API, the desktop app and the MLX runner now report chat and generate streams that did not arrive in full as incomplete. The MLX runner honors stop sequences, has faster batched decoding, and expires unused disk caches. DeepSeek V4.1 Flash was added, and the OpenAI-compatible API keeps assistant text in responses with tool calls. A server fix recovers panics in the pull and push handlers.

**What to check when upgrading** — The summary is based on the change history alone, so we could not confirm whether there are breaking changes. A stream that used to end silently when cut off may now be reported as an error, so check the error handling of clients that consume streaming responses.

Release notice: None

### Rolldown 1.5.0

A JS/TS bundler.

**What changed** — Dev mode switched to pull-based HMR delivery and lazy compilation, and this change is marked BREAKING. New features include source phase imports of `.wasm` files and external modules, and the source phase being passed to the resolve hooks and the plugin context. In code splitting, `experimentalInlineCommonChunks` was renamed to `inlineChunks`, `inlineChunks.maxDuplicatedSize` defaults to 50 KiB, and `experimental.onDemandWrapping` is exposed. There are many output correctness fixes, such as preserving dynamic import namespace identity, handling `{ __proto__ }` when its binding is renamed, and resolving `cjs.default.x` after a default import from CJS.

**What to check when upgrading** — Tools that use Rolldown's dev mode API directly need to adapt to the new HMR delivery. If you used `experimentalInlineCommonChunks`, move to `inlineChunks`.

Release notice: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### 🔺 Major Storybook 11.0.5

A UI component development tool.

**What changed** — Three patches after major 11 (11.0.3 to 11.0.5), with notable speed improvements. In large projects the dev server's freeze after a file edit dropped from 39 s to 2.2 s, the dev server starts without waiting for the composed refs check and the update check, and sizing the docgen worker's heap from the machine cut a build from 95.6 s to 58.2 s. The manager chunk directory was renamed to `sb-manager-chunks` to fix a 404 on GitHub Pages, and it adds a `typescript.docgenTsconfig` option to select the tsconfig of server docgen and an automigration for the removed `viewport.defaultViewport` parameter. CSS transitions are now instant while animations are paused in tests.

**What to check when upgrading** — If you are on 11.0.x, this release can be applied as is. If you are coming from 10, first check the requirements of 11.0 covered in the previous post (Node.js 22.12+, TypeScript 5.9+).

Release notice: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Valkey 9.2.2 · 9.1.5 · 9.0.9 · 8.1.13 · 8.0.14 · 7.2.17

A key/value store.

**What changed** — Six lines were released on the same day, and 9.2.2 and 9.1.5, whose release notes we read, are marked with upgrade urgency SECURITY. Eight CVEs were fixed: a use-after-free when `RESTORE` loads a hash with a duplicate expired field (CVE-2026-125940), a heap buffer overflow on arguments over 4 GiB reachable through `FUNCTION RESTORE` (CVE-2026-125941), two memory errors in the script debugger (CVE-2026-125939, CVE-2026-125943), Sentinel hello messages disclosing the primary's password and redirecting monitoring to an attacker address (CVE-2026-125944), Sentinel configuration injection through a newline (CVE-2026-125945), an integer overflow in the `HSETEX` field count (CVE-2026-125946), and a use-after-free when a function calls `CLUSTER REPLICATE NO ONE` (CVE-2026-125947). There are also many bug fixes, such as replicas and the AOF diverging from the primary and crashes in cluster mode. We did not read the release notes of 9.0.9, 8.1.13, 8.0.14 and 7.2.17 separately.

**What to check when upgrading** — We recommend moving quickly to this patch of your line, especially if you use Sentinel or if untrusted clients can reach `RESTORE`, `FUNCTION RESTORE` or the script debugger. The server now refuses to start with a `nodes.conf` that contains a replicaof cycle (9.2.2).

Release notice: [9.2.2 00-RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.2.2/00-RELEASENOTES) · [9.1.5 00-RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.1.5/00-RELEASENOTES)

### Vue Router 5.7.1 · 5.7.0

A Vue.js routing library.

**What changed** — 5.7.0 is a minor release with breaking changes to experimental APIs. The default key for scroll restoration changed from `to.path + to.hash` to a value that includes the history entry key, the type of optional query params without a default now includes `null`, and a parser used with `format: 'array'` must not throw for `[]`. Data loaders require `@pinia/colada@^2.0.2`, and `refetchOnMount` defaults to `false` in colada loaders. New features include a page tree builder, `EditableTree.insertFile()`, the experimental `createDynamicResolver` and `createNavigationHistory`, and SSR hydration in `RouterView` for Vapor mode. 5.7.1 adds `RouterHistory` back to the classic Router types and skips unplugin transform sourcemaps when builds don't emit them.

**What to check when upgrading** — If you do not use the experimental router or data loaders, this can be applied as is. If you do, update Pinia Colada to 2.0.2 or later and check query param types and scroll restoration behavior. It is better to skip 5.7.0 and go straight to 5.7.1.

Release notice: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## Wrapping Up

pnpm started warning in 12.28.0 about settings that pnpm 13 will not read, so it is worth cleaning up `pnpm-workspace.yaml` before 13 arrives. Grafana 13.4.0 marked the Jaeger exporter and text-map propagation as deprecated, so if you export traces in the Jaeger format, prepare an alternative.

Three releases were left out of the body because we could not confirm their changes (skipped): Oxfmt 0.82.0 (its CHANGELOG says "No significant changes"), Visual Studio Code 1.150.0 (no readable release notes, and the change history has over 500 entries, too many to summarize), and vLLM 0.35.0 (no readable release notes, and the change history has over 1,700 entries, too many to summarize).

The 11 failed checks are sources based on official websites that we could not read because the hosts are blocked on the session network (proxy 403): Expo SDK, GraalVM, JDK, Android, Boundary, Cursor, GitButler, Manus, Swift, Ubuntu and Xcode.

Method: based on npm/PyPI/git tags (GitHub release bodies not accessed)
