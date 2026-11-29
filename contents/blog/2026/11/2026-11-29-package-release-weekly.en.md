---
layout: post
title: Weekly Package Releases — 2026-11-29
date: 2026-11-29
published: 2026-11-29
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/29/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Grafana shipped CVE fixes on all five of its maintained lines, Argo CD fixed seven security advisories and LogTape fixed two, while on the feature side Vite 8.4.0, Nuxt 4.7.0 and pnpm 12.24.0 each shipped a large minor release.

## This Week at a Glance

The period is 2026-11-22 to 2026-11-29 (KST). Versions already covered in the previous post (2026-11-23), such as pnpm 12.23.0 and 11.29.0, Hono 4.13.20, and ClickHouse v26.8.44.3-lts and v26.3.69.4-lts, are not repeated. We confirmed new changes in 32 of the 87 tracked packages. As in the previous post, only the LTS lines of ClickHouse are covered.

This week again we could not read GitHub release pages, so for packages that have a CHANGELOG or release notes inside the repository we read that file. Zed, Electron, Nuxt UI, Nx, Homebrew, Hono, Nuxt, Rspack, Vitest, Argo CD, Crossplane, ollama and React Native Skia have no readable release notes, so we read the change history (commit titles) up to the new tag. These packages are marked `None` under `Release notice`, and because only the change history was read, we could not confirm whether there are breaking changes (changes that require you to modify existing code).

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

**What changed** — Backport patches came out on the two LTS (long-term support) lines every day. On the 26.8 line, three issues were fixed: rows silently going missing when a `MergeTree` table with a projection is read with conditions such as an `AND` under a `NOT`; `REVOKE GRANT OPTION FOR` being accepted but then omitted from `SHOW GRANTS` and the persisted access metadata; and index analysis missing matching rows for a primary key condition wrapped in a widening integer cast. On both lines, fixes landed for a readonly session being able to change its default roles with `SET DEFAULT ROLE` when `readonly_restricts_set_role` is enabled, the secret key of keyed SipHash functions appearing unmasked in `system.query_log`, and a table using another `S3Queue`/`AzureQueue`'s `keeper_path` deleting or moving that queue's source files. Alpine-based images now run `apk upgrade` at build time to pick up security fixes for base packages such as OpenSSL.

**What to check when upgrading** — If you rely on access control and projections, we recommend moving to the latest patch of your LTS line. Deleting or moving source files in `S3Queue`/`AzureQueue` now requires a matching source and the `WRITE` grant, so check your grants if you use that setup.

Release notice: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.30.2

A code editor.

**What changed** — This is the first stable release of the 1.30 series. You can now choose the model that writes commit messages in the Git panel, and there is a new action to fold the document at the current line's indentation and a setting to hide the title bar. The agent now asks for confirmation on in-project file edits that match `always_confirm` patterns, and streams thread saves into zstd. 1.30.2 fixes two clients fighting over one remote server. This summary picks a subset of the 114 commits on the 1.30 branch.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you have set `always_confirm` patterns for the agent, you may now see confirmation prompts for edits inside the project too.

Release notice: None

### pnpm 12.24.0

A Node.js package manager.

**What changed** — Two commands were added: `pnpm audit deprecations`, which lists installed packages that the registry marks as deprecated, and `pnpm audit engines`, which lists packages that don't support the current Node.js version or platform. Both exit with code 1 when such packages exist, so they can be used directly as CI checks. When an install finishes it now shows a checks footer covering deprecated packages, peer dependency issues, the lifecycle scripts that ran and the lockfile's supply-chain verdict, and an updated dependency is printed on one line such as `↑ lodash 4.17.20 → 4.18.1`. On the security side, pnpm now refuses tarballs whose headers npm could read differently (such as a malformed PAX header), and `pnpm approve` no longer grants build scripts to a package with no pending request.

**What to check when upgrading** — If you relied on `pnpm approve <pkg>` in CI or another environment without an interactive terminal, switch to granting permissions in advance via `permissions` or `pnpm approve-builds`. The install output format changed noticeably, so check any scripts that parse it.

Release notice: [pnpm@12.24.0 changelog](https://github.com/pnpm/pnpm/blob/v12.24.0/.changeset/changelogs/pnpm%4012.24.0.md)

### 🔺 Major Electron 45.5.0 · 44.11.6 · 43.8.13

A platform for building desktop apps with web technologies.

**What changed** — 45.5.0 adds `prefersAnimatedImagesStartPaused` to the values returned by `getAnimationSettings()`. Both 45.5.0 and 44.11.6 fix a crash when a spellcheck provider answers a superseded request, the system contrast preference not being reflected in the `prefers-contrast` media query, and the response when `showMessageBox` is called with an already aborted signal, and they pick up Chromium fixes. 44.11.6 also fixes `webContents.centerSelection()` not working on Windows and Linux, and 43.8.13 updates the bundled Node.js to v24.22.3.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. To use the 45 series, which is a major version above the baseline (44), check the changes in 45.0.0 separately.

Release notice: None

### Oxfmt 0.80.0

A JavaScript/TypeScript formatter.

**What changed** — When several imports come from the same source, import sorting now breaks the tie by subgroup. If the order of imports from the same source used to shift between runs, it is now stable.

**What to check when upgrading** — Re-running the formatter right after upgrading may produce diffs that reorder imports from the same source.

Release notice: [npm/oxfmt/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md)

### Oxlint 1.95.0

A JavaScript/TypeScript linter.

**What changed** — The TypeScript rule `no-unsafe-class-instance-assignment` was added. It is the only entry in this version's changelog.

**What to check when upgrading** — This release is safe to upgrade to as is.

Release notice: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Nuxt UI 4.13.1

A UI library for Nuxt.

**What changed** — Many of the fixes are about accessibility. Menu and sidebar toggles now set `aria-expanded`, formatting buttons in `EditorToolbar` expose their pressed state, and the dot hit area in `Carousel` grows to 24px. The promise in `useToast()` now resets the loading fields when it settles, `ChatPrompt` queues instead of stopping while the prompt has text, and loading the ESLint config on Windows was fixed.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. The repository's CHANGELOG moved releases after 4.12.2 to the GitHub releases page, so it has no entry for this version.

Release notice: None

### 🔺 Major Nx 24.1.0 · 24.0.7

A monorepo build system.

**What changed** — 24.1.0 makes ESLint v10 the default and adds a migration for existing workspaces. Inferred ESLint and Vitest targets can now run from the workspace root, a pruned `bun.lock` is generated for Bun deploy outputs, and the agentic `nx migrate` supports GitHub Copilot CLI. Preset generators no longer scaffold `apps` and `libs` folders, and the deprecated `classproperties` babel preset option was removed. 24.0.7 is a patch that warns when a `dependsOn` `project:target` matches nothing and avoids rebuilding the project graph twice for the same edit, among other fixes.

**What to check when upgrading** — Only the commit history was read, so we could not fully confirm whether there are breaking changes. 24.1.0 includes the ESLint v10 migration and the removal of the `classproperties` option, so upgrade with `nx migrate` and review the lint configuration changes.

Release notice: None

### Grafana 13.3.2 · 13.2.7 · 13.1.11 · 13.0.14 · 12.4.16

A metrics dashboard.

**What changed** — Security releases came out on all five maintained lines at once. 13.3.2 fixes CVE-2026-107561 and CVE-2026-88960, and the other lines also fix CVE-2026-88943, for three fixes in total. The CHANGELOG lists only the CVE numbers and does not describe what was at risk. 13.3.2 also preserves existing folder identities when provisioning creates child folders.

**What to check when upgrading** — We recommend moving to the latest patch of the line you use. These are security patches within the same line, so no configuration changes are needed.

Release notice: [CHANGELOG.md](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Homebrew 7.0.17 (2 patches)

A macOS package manager.

**What changed** — 7.0.16 and 7.0.17 include several security-related fixes. Download credentials are now scoped to the source origin, download domains that look like command options are rejected, and update revisions are validated. For users, self-updating casks are no longer upgraded redundantly, failed cask upgrades stay retryable, and verbose `brew fetch` shows download locations.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. It arrives automatically with `brew update`.

Release notice: None

### LogTape 2.4.3 · 2.3.14 · 2.2.17 · 2.1.21 · 2.0.30

A JavaScript logging library.

**What changed** — The same fixes shipped on five maintenance lines. Two security advisories were fixed: `@logtape/redaction` failing to redact sensitive values inside `Error`, `Map` and `Set` (GHSA-f9j8-mv7v-85gr), and `@logtape/syslog` emitting invalid header fields and structured data IDs as is (GHSA-2qxc-5xj9-7342). `getRotatingFileSink()` in `@logtape/file` no longer stops logging after the active log file is deleted, and `@logtape/otel` no longer pulls in OpenTelemetry dependency versions affected by GHSA-8988-4f7v-96qf. We could not confirm CVE numbers.

**What to check when upgrading** — If you use `@logtape/redaction` to mask sensitive data in logs, we recommend upgrading right away. Move to the latest patch of your line; there are no API changes.

Release notice: [CHANGES.md](https://github.com/dahlia/logtape/blob/main/CHANGES.md)

### Vite 8.4.0

A frontend build tool.

**What changed** — `server.fs.strict: 'extended'`, which narrows which files the dev server allows access to, and `environment.addSafeModule` were added. Bundled dev mode now works for SSR, worker chunks are included in the build manifest, failed CSS preloads can be retried, and errors thrown in plugin hooks carry the plugin name. The `--configLoader` option was stabilized and `--configLoader=runner` is now deprecated (scheduled for removal), and `css.devSourcemap` moved to `dev.sourcemap.css`. There are also bug fixes such as escaping import specifiers and skipping empty CSS files, plus build performance improvements.

**What to check when upgrading** — If you use `--configLoader=runner` or `css.devSourcemap`, prepare to move to the new options. Empty CSS files are no longer emitted, so check any scripts that depend on the list of output files.

Release notice: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### ESLint 10.16.0

A JavaScript code analysis tool.

**What changed** — `eqeqeq` gained a suggestion (a fix you can pick and apply in the editor) to compare with both `null` and `undefined`, and `no-eq-null` and `no-new-native-nonconstructor` gained suggestions too. `no-shadow` handles TypeScript `import =` type imports, TypeScript-related false positives in `no-use-before-define` and `no-invalid-this` were fixed, and `ESLint.CalculatedConfig` was added as the return type of `calculateConfigForFile()`.

**What to check when upgrading** — This release is safe to upgrade to as is.

Release notice: [CHANGELOG.md](https://github.com/eslint/eslint/blob/main/CHANGELOG.md)

### Hono 4.13.23 (3 patches)

A web framework for edge environments.

**What changed** — 4.13.21 through 4.13.23 brought a series of stricter input checks. `parseBody()` skips keys containing `constructor.prototype`, JWT accepts only the canonical encoding of a signature, SSE rejects line breaks in `retry`, and basic auth throws an error if the username or password is not a string. On the client, a path param could change the host, and that was fixed.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you were receiving JWT signatures in a non-canonical encoding, they may now be rejected.

Release notice: None

### Kubernetes v1.37.3 · v1.36.7

A container orchestration platform.

**What changed** — Both lines are now built with Go 1.26.11. Fixes include a scheduler crash when a Pod is rapidly deleted and recreated with the same name and namespace, kubelet failing to register CSINode objects when a node is quickly recreated with the same name (which kept CSI volumes from attaching), and kubeadm's automatic rollback after a failed etcd upgrade restoring into the wrong directory. v1.37.3 fixes a regression where default histogram buckets went missing with `NativeHistograms` enabled, and v1.36.7 fixes a 1.35+ regression where exec readiness probes stopped running once a pod began terminating.

**What to check when upgrading** — These are bug fixes within the same minor, so you can upgrade as is. If you upgrade etcd with kubeadm, it is safer to move to this version first.

Release notice: [CHANGELOG-1.37.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.37.md)

### Nuxt 4.7.0

A server-rendered framework built on Vue.js.

**What changed** — An experimental `webmcp` feature for agent tools and a Nitro v3 server builder were added, along with many build performance improvements such as building the client and server concurrently. `<NuxtErrorBoundary>` now catches server-side errors and exposes `clearBoundaryError`, `addRouteMiddleware` returns an unregister function, and `navigateTo` with `open` now defaults to `noopener`. Fixes also deny the dev server access to Nitro's server output and apply route rules to paths with repeated slashes and to payload URLs. This summary focuses on the feature and performance entries among the 352 commits since 4.6.4.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you use `window.opener` in windows opened with `navigateTo`'s `open`, the new `noopener` default may change that behavior.

Release notice: None

### OpenSearch 3.10.1 · 2.19.8

A distributed search engine.

**What changed** — 3.10.1 fixes scripted source reads failing on compound segments because the Java agent denied opening the file, and updates the bundled JDK to 25.0.5.1. 2.19.8 blocks ptrace and process memory access in the system call filter, bounds the `min_hash` filter parameters to prevent OOM, and updates Jackson, zstd-jni and Netty to address multiple CVEs. We could not confirm the CVE numbers.

**What to check when upgrading** — If you are on the 2.x line, we recommend moving to 2.19.8 for the dependency security updates. Both are patches and can be applied as is.

Release notice: [3.10.1 release notes](https://github.com/opensearch-project/OpenSearch/blob/3.10.1/release-notes/opensearch.release-notes-3.10.1.md)

### React Router 8.5.3 · 7.18.7

A React routing library.

**What changed** — In 8.5.3, `navigator.push()` and `replace()` from `<RouterProvider>` now forward options such as `mask`, `flushSync` and `viewTransition` instead of dropping them. It also fixes `useBlocker` blocking twice, the current `actionData` disappearing while a submission to another route is loading, and `session.unset()` not removing flashed values, and it leaves clicks on links with a `download` attribute to the browser. Both versions limit `matchPath` to 12 optional (`?`) markers per pattern, and 7.18.7 declares `@types/react` as an optional peer dependency.

**What to check when upgrading** — Route patterns with more than 12 optional segments will now be rejected, so check for them. Otherwise you can upgrade as is.

Release notice: [packages/react-router/CHANGELOG.md](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Rspack 2.3.4

A web bundler written in Rust.

**What changed** — Lightning CSS gained the `lightDark` and `drafts.scrollNavigationControls` options. Fixes cover restoring modules from cache while ignoring `force_build`, unnecessary dependencies on extracted CSS modules, and client references returned by server actions going missing from RSC output, along with tree-shaking and external CSS `@import` handling. `swc_core` was updated to 85.0.0 to keep React Compiler source maps, and HMR performance improved.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you use the persistent cache, it is safer to clear it once and rebuild after upgrading.

Release notice: None

### Vitest 5.1.2

A unit test framework built on Vite.

**What changed** — Browser mode no longer fails to mock assets and computed dynamic imports, and failure screenshots are saved per instance. A failed retry no longer leaves new snapshots behind, global setup errors are no longer reported as "no test files", and duplicate coverage metrics caused by source map differences were fixed. `--changed` is no longer allowed with `vitest related`.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. Scripts that use `vitest related --changed` will be rejected from this version on.

Release notice: None

### Argo CD v3.6.3 · v3.5.9

A GitOps deployment tool for Kubernetes.

**What changed** — Both lines received fixes for seven security advisories in a single commit. The commit does not list the advisory numbers or details, so we could not confirm them. Beyond that, temporary certificate and key files are removed after adding a Helm repository, API responses get no-cache headers, and GitHub App installation lookup is now per organization with a configurable timeout. Apps are refreshed when a CRD they manage changes, a stale operation state no longer overwrites a terminate request, and Kyverno policy health checks were fixed.

**What to check when upgrading** — This release contains security fixes, so we recommend moving to the latest patch of your line. Only the commit history was read, so we could not confirm whether there are breaking changes.

Release notice: None

### Biome 2.6.9

A frontend toolchain combining a formatter and a linter.

**What changed** — Although it is a patch version, a large number of nursery (experimental) rules were added. These include rules for test code (`noTestGlobals`, `useTopLevelDescribe`, `useExpectToHaveLength` and more), `noTailwindConflictingClasses` for conflicting Tailwind CSS classes, `useTanstackQueryExhaustiveDependencies` for TanStack Query `queryKey` dependencies, and `noUnsafeSqliteInterpolation` for code that interpolates values into SQLite queries. Scope analysis for Astro files improved, and a Markdown parser hang on block quote lines with only spaces after `>` and several parser panics were fixed.

**What to check when upgrading** — Nursery rules only run when enabled, so you can upgrade as is. Some HTML and Markdown formatting output may change, so review the formatting diff once after upgrading.

Release notice: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Crossplane v2.5.0 · v2.4.4 · v2.3.8 · v1.20.15

An add-on for managing infrastructure with Kubernetes.

**What changed** — In v2.5.0, Compositions can have a deletion policy, and letting functions control the deletion of composed resources arrives behind the `--enable-function-controlled-deletion` flag. A Composition's `revisionHistoryLimit` cleans up old CompositionRevisions, and composition functions can be given optional credentials. On the patch lines (v2.4.4, v2.3.8, v1.20.15), RBAC grants now require exact MRD ownership, grant names are validated, and rules from rejected permission requests are revoked.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. The RBAC changes on the patch lines may reject permission requests that used to pass, so check provider permissions after upgrading.

Release notice: None

### Gradle 9.9.3

A Java build tool.

**What changed** — This patch fixes one issue: 9.9.2 failing to start when `GRADLE_USER_HOME` is on an ImDisk RAM disk. The security fixes from 9.9.1 and 9.9.2 are still included.

**What to check when upgrading** — This release is safe to upgrade to as is.

Release notice: [release notes](https://github.com/gradle/gradle/blob/v9.9.3/platforms/documentation/docs/src/docs/release/notes.md)

### ollama v0.40.19 (2 patches)

A tool for running open models locally.

**What changed** — v0.40.18 and v0.40.19 center on the MLX runner. Decode and prefill on Metal got faster, short histories are handled faster, and tensor helpers and model setup are now shared across architectures.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. These changes apply when you use the MLX runner on Apple Silicon.

Release notice: None

### podman v6.2.1 · v5.8.11

A container engine.

**What changed** — v6.2.1 fixes ConfigMaps and Secrets mounted as executable with `podman kube play` not being executable right at pod launch, and the Docker-compatible API returning an empty image author and failing to inspect networks without a gateway. Both versions fix read-only containers using secrets failing to start and `podman exec` failing to set `oom_score_adj` as a rootless user. v5.8.11 also fixes being unable to connect to a VM on Windows after the host was shut down.

**What to check when upgrading** — This release is safe to upgrade to as is.

Release notice: [RELEASE_NOTES.md](https://github.com/podman-container-tools/podman/blob/v6.2.1/RELEASE_NOTES.md)

### React Native Skia v3.13.1 · v3.12.0 · v3.11.1 · v2.15.7

A library that brings the Skia graphics engine to React Native.

**What changed** — 3.x adds `Surface.flushAsync()` and `Skia.purgeGpuResources()` for freeing GPU resources, and now uses one recorder per offscreen surface. Apple binaries for CocoaPods and SPM are now downloaded from GitHub releases, and v3.13.1 fixes the ITMS-91063 warning on App Store submission caused by build stamp file names. 2.x (v2.15.6 and v2.15.7) received backports that throw `SkiaSurfaceUnavailableError` when the web has no drawing surface and accept a `TypefaceFontProvider` wherever a `FontMgr` is expected.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. The download location for iOS binaries changed, so check this if GitHub downloads are blocked on your internal network.

Release notice: None

### Rolldown 1.3.4

A JS/TS bundler written in Rust.

**What changed** — A built-in `injectPlugin` with `include`/`exclude` was added, along with `maxDuplicatedSize` to keep widely copied chunks as files and `declaredModuleSize` for plugins to declare a module's real size. Passing the `watch` option to `build()` now warns. There are many bug fixes, such as code splitting counting JSON modules as 0 bytes, overwriting `module.exports` of a CommonJS entry, and hangs when `resolveId` awaits `this.load()`.

**What to check when upgrading** — This release is safe to upgrade to as is. The code splitting fixes may slightly change chunk composition, so compare your bundle output.

Release notice: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Rust 1.100.1

A systems programming language.

**What changed** — It fixes a regression in 1.100.0 where a change to the unstable `const` version of `Iterator` caused some types not to be seen as implementing `Iterator` even when a valid implementation existed.

**What to check when upgrading** — If you hit `Iterator`-related compile errors after upgrading to 1.100.0, this version resolves them. This release is safe to upgrade to as is.

Release notice: [RELEASES.md](https://github.com/rust-lang/rust/blob/1.100.1/RELEASES.md)

### Storybook 10.6.9

A UI component development tool.

**What changed** — Telemetry now detects renderers for React Native, Astro and unlisted frameworks. It is the only entry in this version's changelog.

**What to check when upgrading** — This release is safe to upgrade to as is.

Release notice: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Valkey 9.2.1

A key/value store.

**What changed** — Because of the TLS loading change in 9.2.0, the server refused to start or apply TLS configuration when an expired root certificate was left in a `tls-ca-cert-file` bundle; this was fixed by restoring the pre-9.2 behavior. Crash fixes include a `PHGET` crash during a forkless save, a double mutex unlock when reducing the number of IO threads, and a use-after-free while handling a cluster bus message. The upgrade urgency is MODERATE.

**What to check when upgrading** — If your server would not start because of TLS after upgrading to 9.2.0, this version resolves it. It is a patch within the same minor and can be applied as is.

Release notice: [00-RELEASENOTES](https://github.com/valkey-io/valkey/blob/9.2.1/00-RELEASENOTES)

### Vue Router 5.5.3 · 5.5.2

The official routing library for Vue.js.

**What changed** — 5.5.3 makes `__VUE_OPTIONS_API__` default to true in the Node ESM entry and adds a `caseSensitive` option to the experimental router. 5.5.2 removes the old `NavigationResult` from the experimental API and fixes experimental-feature bugs such as data loader context leaking between SSR requests and scroll restoration for vapor components.

**What to check when upgrading** — If you used `NavigationResult` from the experimental API, it was removed in 5.5.2 and you need to update your code. If you only use the stable API, you can upgrade as is.

Release notice: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## Wrapping Up

One release was left out of the body because we could not read its changes (skipped): Visual Studio Code 1.148.0. The repository has no readable release notes and the change history has more than 500 entries, so it could not be summarized.

The 11 failed checks are sources based on official websites that we could not read because the hosts are blocked on the session network: Expo SDK, GraalVM, JDK, Android, Boundary, Cursor, GitButler, Manus, Swift, Ubuntu and Xcode.

Method: based on npm/PyPI/git tags (GitHub release bodies not accessed)
