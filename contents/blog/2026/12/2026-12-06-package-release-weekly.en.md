---
layout: post
title: Weekly Package Releases — 2026-12-06
date: 2026-12-06
published: 2026-12-06
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/06/weekly/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Storybook shipped major version 11.0, which requires Node.js 22.12+ and TypeScript 5.9+; Istio fixed a security issue on three lines where DENY policies on `source.trustDomains` were not enforced; and Consul 2.1.1 and pnpm 12.25–12.27 fixed several security advisories.

## This Week at a Glance

The period is 2026-11-29 to 2026-12-06 (KST). Versions already covered in the previous post (2026-11-29), such as ClickHouse v26.8.50.9-lts, ollama v0.40.19 and Homebrew 7.0.17, are not repeated. We confirmed new changes in 29 of the 87 tracked packages. As in the previous post, ClickHouse covers only the LTS lines.

This week again we could not read GitHub release pages, so for packages that have a CHANGELOG or release notes inside the repository we read that file. Zed, Electron, Next.js, Nx, Homebrew, Omarchy, Istio, Nuxt, Rspack, Turborepo, Argo CD, Jotai, ollama and React Native Skia have no readable release notes, so we summarized them from the change history (commit titles) up to the new tag. These packages are marked `None` under `Release notice`, and because only the change history was read, we could not confirm whether there are breaking changes (changes that require you to update existing code).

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

**What changed** — Both are minor releases on LTS (long-term support) lines. 26.14.0 ('Lithium') adds `fs.mkstemp()` for safely creating temporary files, `subprocess.timedOut` to tell whether a child process ended on a timeout, `crc32c` in `zlib`, `mockReturnValue` and promise helpers in the test runner, and `--experimental-strip-private-modules` for stripping types from private modules, and `AbortSignal` got faster. 24.23.0 ('Krypton') adds `Buffer.stringLength()` for a string's byte length and `isLatin1`, the HTTP header name/value checks `isValidHeaderName()` and `isValidHeaderValue()`, and `diff()` and `snapshot()` on `perf_hooks` histograms, and `process.ref`/`unref` graduated from experimental. Alpine Linux was promoted to tier 2 support.

**What to check when upgrading** — These are minor releases, so you can upgrade as is. The 26 line is marked LTS in this change history, so if you had been using it as Current, it is worth rechecking its support schedule.

Release notice: [CHANGELOG_V26.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.14.0) · [CHANGELOG_V24.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V24.md#24.23.0)

### astro 7.4.14

A JavaScript web framework.

**What changed** — This patch carries several security-related fixes. Objects that stringify to text, such as an `Error`, are now escaped in template expressions and JSX/MDX instead of being rendered as raw HTML, and an action name percent-encoded more than once can no longer reach a different action than the one `getActionContext()` reports. `image.domains` and `image.remotePatterns` entries without a `protocol` no longer allow data URIs written with a host; they now allow only `http` and `https`. Other fixes cover every later request failing on Cloudflare Workers after a request was cancelled during initialization, `memoryCache()` returning a 500 when serving a cached 204, 205 or 304 response, and Fonts API fallbacks losing bold and italic styles.

**What to check when upgrading** — If your image settings rely on data URIs, add a separate `{ protocol: 'data' }` entry to `remotePatterns`. `remotePatterns: [{}]` on its own no longer allows data URIs.

Release notice: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.56.12-lts · v26.3.77.6-lts

A columnar database.

**What changed** — Backport patches came out on the two LTS lines almost every day, and many are security fixes. Fixes cover SQL injection into queries sent to MySQL servers that use `NO_BACKSLASH_ESCAPES`, credentials being sent in plain text to a MySQL server that offers no TLS even when a CA is configured, functions such as `getServerSetting` and `getMacro` showing server settings without a permission check, and the grant check of forwarded roles being bypassed through a forged `TCP_INTERSERVER` interface. Passwords in ODBC/JDBC connection strings being left in plain text in the bridge request URL, and login handling when a user with the same name exists in another user directory (such as LDAP), were also fixed down to the 26.3 line. On the 26.8 line, `Values` data read by streaming engines such as Kafka no longer has its SQL expressions interpreted, `quantileDD` error was fixed, CPU overhead on inserts into tables with materialized views was reduced, and the `normalizedQueryHashUnordered` function was added.

**What to check when upgrading** — If you use MySQL integrations or user and role permissions, we recommend moving to the latest patch of your LTS line. Tables in a `Filesystem` database must now be files inside the database directory, so check your paths if you use that feature.

Release notice: [docs/changelogs](https://github.com/ClickHouse/ClickHouse/tree/master/docs/changelogs)

### Zed v1.31.0

A code editor.

**What changed** — This is the first stable release of the 1.31 series. Windows now uses a native AppContainer sandbox, holes that allowed bypassing protected paths on macOS were closed, and network checks in the Linux sandbox were fixed. You can now choose a thinking level for Ollama models, and pick the model, profile and thinking effort per thread. The terminal highlights links on hover in mouse mode, and the Amazon Bedrock provider now discovers its model list at run time. This summary picks a subset of the commits on the 1.31 branch.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you run tools inside the sandbox on Windows, check their behavior once, since the sandbox mechanism changed.

Release notice: None

### pnpm 12.27.0 · 12.26.0 · 12.25.0

A Node.js package manager.

**What changed** — Three minor releases came out in one week. Starting with 12.26.0, pnpm can install command-line tools such as jq, ripgrep and the GitHub CLI from their publishers' release archives (`pnpm add gh@aqua:cli/cli`). The lockfile records the per-platform download and its checksum, and 12.27.0 adds the `gh-release:` protocol, which installs a tool from any GitHub repository's releases. 12.25.0 builds and runs Rust crates with `pnpm add -g crate:<name>` and `pnx crate:<name>`, and `pnpm pack` takes package specs like `npm pack`. On the security side: tarball, git and directory dependencies with an invalid `name` in `package.json` are refused; two URL dependencies that could share one virtual store directory were fixed; lifecycle scripts now run with `/bin/sh` by default so a bin named `sh` can no longer replace the shell; `pnpm view` strips control characters from its output; and the bundled node-gyp's tar advisory (GHSA-7c32-79xj-j3jp) was addressed.

**What to check when upgrading** — Tarball URL and git dependencies without a `name` now fail with `ERR_PNPM_MISSING_PACKAGE_NAME`, so if you use such dependencies, make sure installs still work. A named registry can no longer be called `aqua`.

Release notice: [pnpm@12.27.0](https://github.com/pnpm/pnpm/blob/v12.27.0/.changeset/changelogs/pnpm%4012.27.0.md) · [pnpm@12.26.0](https://github.com/pnpm/pnpm/blob/v12.26.0/.changeset/changelogs/pnpm%4012.26.0.md) · [pnpm@12.25.0](https://github.com/pnpm/pnpm/blob/v12.25.0/.changeset/changelogs/pnpm%4012.25.0.md)

### 🔺 Major Electron 45.6.1 · 44.12.1 · 43.9.1

A desktop app platform.

**What changed** — All three lines picked up a large batch of fixes cherry-picked from Chromium, V8, Skia, ANGLE and others (109 on 45, about 230 on 44 and 43), along with a zstd fix. 45 and 44 retarget the native window relay when a WebContents moves to another window and draw menu bar access key underlines in the text color, and 45 fixes a dangling pointer when releasing an offscreen-rendering shared texture. The 43.9 series updates the bundled Node.js to v24.23.0.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. These releases carry many Chromium fixes, so we recommend moving to the latest patch of your line. The 45 series is a major version above the baseline (44), so check the changes in 45.0.0 separately.

Release notice: None

### Oxlint 1.96.0

A JS/TS linter.

**What changed** — Six `padding-around-*` rules were added for jest/vitest test code, enforcing blank lines around `describe` blocks, `beforeEach`/`beforeAll`/`afterEach` blocks and groups of `expect` calls, along with `require-template-description`, which requires descriptions on JSDoc template tags. `preserve-caught-error` now reports a missing catch parameter only when a new error is thrown, reducing false positives.

**What to check when upgrading** — The new rules only apply when enabled, so you can upgrade as is.

Release notice: [npm/oxlint/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxlint/CHANGELOG.md)

### Next.js 16.5.0

A server-rendering React framework.

**What changed** — This minor release collects nearly 980 commits since 16.4.0, and only the notable ones are picked here. In Turbopack, `turbopackMinifyBeforeChunking` (minify before splitting into chunks) and garbage collection are now on by default, and production builds gained a maximum chunk size setting. For `'use cache'`, `durableUseCacheEntries` is on by default, and blocking revalidation for `fetch` and `unstable_cache` was fixed. Experimental additions include a Go front server for `next start` and Go routes (`experimental.goRoutes`), the `@next/mcp` package with auth and tool primitives, and `router.experimental_prepare()`. The `experimental.lockDistDir` opt-out option was removed.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you set `experimental.lockDistDir: false`, remove it since the option is gone, and since Turbopack defaults changed, compare your build output size and chunk layout once.

Release notice: None

### 🔺 Major Nx 24.1.1

A monorepo build system.

**What changed** — A patch focused on startup speed. Plugin workers no longer load the project graph and daemon client at startup, the daemon no longer blocks on package manager spawns at startup, and every Nx process no longer runs git in a repo with no remote. The Nx version is now always hashed into task hashes, and fixes cover remote cache results with links inside the workspace failing to restore and `nx:run-script` forwarding args without quoting.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. Because the Nx version is now part of task hashes, the first run after upgrading may refill the cache.

Release notice: None

### FastAPI 0.165.2

A Python web framework.

**What changed** — 0.165.1 fixes multiple file upload pickers in Swagger UI, and 0.165.2 fixes logging compatibility with OpenTelemetry 1.46. The docs now explain the CSRF risks of using Pydantic's `Json` type.

**What to check when upgrading** — You can upgrade as is. If you accept the `Json` type as a form field, read the newly added CSRF documentation.

Release notice: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Homebrew 7.0.19

A macOS package manager.

**What changed** — For casks whose apps update themselves, Homebrew now records the newer app version and shows it in the upgrade line, and no longer reinstalls self-updating casks that are already current. `uninstall` names only real dependents and reads options from each install receipt, and `doctor` suggests `autoremove` for unlisted dependencies. Apple M6 CPU recognition, exit code 141 when piped output is closed early, and a `tap-info --installed` crash fix were also added.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. Homebrew updates itself, so there is little to do.

Release notice: None

### 🔺 Major Omarchy v4.6.0

A configuration set that builds a Hyprland desktop on Arch Linux.

**What changed** — The boot side changed the most. UEFI Secure Boot can now be enabled as an opt-in (with documentation), and a menu to move a Limine machine to systemd-boot and Windows dual boot using an XBOOTLDR partition were added. A new Auto Dock appears only on workspaces that have a window, and the dock is now translucent by default. Hyprland VRR (variable refresh rate) is off by default, and the Epic Games Launcher can be installed alongside Steam. Opening the laptop lid now wakes the display and lock screen, and hardware support for some MacBook and HP devices was improved.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. This is a major version above the baseline (v3.8.0) with many boot loader changes, so we recommend taking a snapshot before updating.

Release notice: None

### Vite 8.4.1

A frontend build tool.

**What changed** — Fixes cover `mergeConfig` not merging per-environment configs properly and `bun` being treated as a Node builtin. The dev server's `this.resolve` now defaults to `external: false`, and environments without WASM SIMD fall back to the non-wasm es-module-lexer. Declaring CSS module sizes to Rolldown and exposing the `ResolvedEnvironmentOptions` type were also added.

**What to check when upgrading** — You can upgrade as is. If you merge several environment configs with `mergeConfig`, check that the result matches your intent.

Release notice: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.3.2 · 21.2.27 · 20.3.36

A JavaScript framework.

**What changed** — 22.3.2 is a patch with many bug fixes. It fixes hydration picking the wrong node after `<ng-content>` or `@let`, nested `@defer` blocks being dropped while the parent hydrates, and now throws a coded error when an `@for` collection is not iterable. Exposure of `window.opener` through sanitized HTML links was blocked, and fixes cover infinite numbers in signal forms, aborting in-flight `FetchBackend` requests when the injector is destroyed, and cancelling active navigations when the router is disposed. 21.2.27 and 20.3.36 contain only one fix in the `upgrade` package for downgraded component templates.

**What to check when upgrading** — You can upgrade as is. If you render user-supplied HTML via `innerHTML`, we recommend moving to 22.3.2.

Release notice: [CHANGELOG.md](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### Istio 1.32.1 · 1.31.5 · 1.30.9

A service mesh.

**What changed** — The same security fixes landed on all three lines. AuthorizationPolicies that DENY on `source.trustDomains` were silently not enforced, and this was fixed, along with identity confusion in SAN tag classes and istiod not bounding the size of JWKS and OpenID discovery responses. Other fixes cover istiod crashing on the gateway-name label when Gateway API is disabled and panics on an xDS NACK for an unsubscribed type and on waypoint DNS clusters without endpoints, and the CA CRL is now mounted in waypoint and gateway templates.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes, and we could not confirm CVE numbers. If you have DENY policies on `source.trustDomains`, they may not actually have been enforced, so we recommend upgrading right away.

Release notice: None

### Nuxt 4.7.1

A server-rendering Vue.js framework.

**What changed** — A patch that polishes the Nitro v3 server builder introduced in 4.7.0. Fixes cover mounting Nitro v2 middleware, the `swr` default, `matchedRoute.path` for legacy handlers, copying public assets before prerendering, and prerendering `generate.routes`. `useCookie` refs created outside components are now shared, and fixes cover `useAsyncData`/`useFetch` throwing on WebKit 26 and the missing entry script modulepreload. Performance improvements include building Vite environments concurrently and reusing the static app head across requests.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you are trying the Nitro v3 builder, we recommend moving to this patch.

Release notice: None

### Prettier 3.10.2

A code formatter.

**What changed** — A missing semicolon after a class property marked `// prettier-ignore` was fixed. `.eslintrc` is no longer inferred as YAML (`inferredParser` from `--file-info` is `null`), and Flow definite assignment assertions (`value!: number`) are supported.

**What to check when upgrading** — You can upgrade as is. If you formatted an extensionless `.eslintrc` with Prettier, you now need to specify the parser yourself.

Release notice: [CHANGELOG.md](https://github.com/prettier/prettier/blob/main/CHANGELOG.md)

### Rspack 2.3.6

A web bundler.

**What changed** — This combines 2.3.5 and 2.3.6. View transition names inside CSS Modules are now scoped, and import map integrity (SRI) is supported for ESM chunks. Fixes cover Module Federation providers not being restored on a legacy cache restart, string export names in RSC action entries, preserving loader metadata for inline requests, and replacing ICSS values in global keyframe names. There are many performance improvements in stats generation and loader handling.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you use `view-transition-name` in CSS Modules, names are now scoped, so check any code that relied on global names.

Release notice: None

### Turborepo 2.11.14

A JS/TS build system.

**What changed** — Despite the patch number, it adds a fair number of features. It supports the vlt package manager, and `turbo trace`, which picks only the tests affected by changed code, gained `turbo trace why --summary` to explain why a test was selected and `@turbo/trace` plugins for jest and vitest. For tool installs, it can ask an ordered list of registries and read registries from files in the repository. Files behind `node_modules` links are no longer hashed as task inputs, and a task extended without inputs keeps its default inputs.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. Task input hashing changed, so the cache may refill right after upgrading.

Release notice: None

### Argo CD v3.6.4 · v3.5.10

A Kubernetes deployment tool.

**What changed** — Both lines polish FIPS 140 mode. In FIPS 140-3 mode the server encryption key is derived with HKDF, FIPS 140-only mode uses AES-GCM with a random nonce and only compatible SSH ciphers, and Endpoints subsets are sorted with SHA-256 instead of MD5. Fixes also cover application list sorting, UI extension loading, and CSS source maps being compiled into production bundles. 3.6.4 includes a controller change, marked breaking (`!`), that excludes target resources filtered out by `resource.selectors`, and 3.5.10 includes an OCI fix that falls back to a repository-scoped request when the registry ping fails.

**What to check when upgrading** — Only the commit history was read, so we could not confirm the detailed impact. If you use `resource.selectors` on the 3.6 line, the sync targets may change, so check the diff before upgrading.

Release notice: None

### Biome 2.6.10

A frontend toolchain.

**What changed** — A large number of nursery (experimental) rules were added: about ten rules for the Convex backend, Vue rules (such as `noVueComputedPropertyCall`), `noTailwindLegacyImportant` for Tailwind's old `!important` syntax, TanStack Query rules, and general rules such as `noArrayReduce`, `useElseIf` and `useSetMethods`. Commands such as `biome check`, `lint` and `format` got 14–18% faster, and fixes cover Tailwind rules scanning the whole project, a regression that followed symbolic links inside `node_modules`, and several Markdown formatter issues. `biome migrate` now moves `"recommended": true` to the new `"preset"` setting.

**What to check when upgrading** — Nursery rules only apply when enabled, so you can upgrade as is. If `"recommended": true` is still in your config, run `biome migrate` once.

Release notice: [CHANGELOG.md](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Consul v2.1.1

A service discovery and configuration tool.

**What changed** — A patch centered on security fixes. It moves to `go-jose` v4 to address several advisories including GHSA-mgcc-cww5-fp2q, updates `golang.org/x/net` to resolve GO-2026-6860 and GO-2026-6866, and sets `Content-Type: text/plain` on the invalid `max_stale` error response to mitigate XSS. It also fixes an invalid value such as `yes` in `CONSUL_HTTP_SSL_VERIFY` disabling certificate verification, and the gRPC resource commands not verifying TLS certificates. On the bug side, fixes cover a deadlock that stalled cluster peering streams after a server restart, a deadlock between snapshot restore and streaming subscriptions, and a collapse in catalog write throughput.

**What to check when upgrading** — With many security fixes, we recommend upgrading right away. Leaving `P-256` out of `TLS.Outgoing.ECDHCurves` in the mesh config is now rejected, so check that setting if you use it.

Release notice: [CHANGELOG.md](https://github.com/hashicorp/consul/blob/v2.1.1/CHANGELOG.md)

### Flutter 3.50.2

A native app framework.

**What changed** — A hotfix. It fixes a Windows crash when the IO and raster threads do GPU work concurrently, performance and lockup issues with the new Linux rendering, and iOS apps crashing when a plugin sends a message after the engine has shut down. `flutter test --platform=chrome` re-downloading assets for every test suite was also fixed. `flutter_tools` no longer retains credentials embedded in the Flutter SDK repository URL and `FLUTTER_GIT_URL`, and Dart was updated to 3.14.2.

**What to check when upgrading** — You can upgrade as is. If you fetched the Flutter SDK using a repository URL with a token in it, we recommend moving to this version.

Release notice: [CHANGELOG.md](https://github.com/flutter/flutter/blob/3.50.2/CHANGELOG.md)

### Jotai 3.1.0

A React state management library.

**What changed** — The remaining deprecated utilities, `useReducerAtom` and `freezeAtomCreator`, were removed, and the v3 migration guide now explains their replacements. Fixes cover a value set while hidden by React `Activity` not showing when it becomes visible again, `store.set` failing to detect a change, and dependencies being pruned incorrectly when a superseded promise settles.

**What to check when upgrading** — This summary is based only on the change history. If you use `useReducerAtom` or `freezeAtomCreator`, imports break in 3.1.0, so switch to the replacements in the migration guide before upgrading.

Release notice: None

### ollama v0.40.21

A tool for running open models locally.

**What changed** — This combines v0.40.20 and v0.40.21. The molmo3 model is supported on MLX, including grounding. The OpenAI-compatible API now sends an SSE error frame and `[DONE]` when an error occurs mid-stream, and generates unique response IDs. Gemma 4 tool calls missing a closing brace are repaired or reported, and Gemma 4's larger declared image budgets are honored. The Claude and ChatGPT switches were removed from the macOS menu bar.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you handle stream errors from the OpenAI-compatible API yourself, check the error frame format.

Release notice: None

### React Native Skia v3.14.0

The Skia graphics library for React Native.

**What changed** — Error handling was reorganized. Native code and the decoding, compiling and GPU factories throw named Skia errors, readbacks resolve with data or reject with a named error, and WebGPU device loss is followed. `MakeFromEncodedAsync` for decoding images off the JS thread and exposure of GPU memory budgets to JS were added. Fixes cover missing glyphs in `<TextPath>`, anti-aliasing of Group clips on native, and `TypefaceFontProvider` not being accepted where a `FontMgr` is expected.

**What to check when upgrading** — Only the commit history was read, so we could not confirm whether there are breaking changes. If you distinguish Skia errors by their message strings, check your code since they are now named errors.

Release notice: None

### Rolldown 1.4.0

A JS/TS bundler.

**What changed** — Rolldown now supports `import defer`, which delays a module's evaluation until it is actually used, through `experimental.importDefer`, and keeps the deferred evaluation in one-chunk and multi-chunk builds, import cycles, top-level `await`, and CommonJS and JSON modules. An experimental persistent scan cache was added, and `experimental.nativeMagicString` is now on by default with the option removed. Repeated `require()` of the same ES module returns the same object, and output files are written in parallel. Many bugs around top-level `await` in code splitting, CommonJS export resolution and HMR were fixed.

**What to check when upgrading** — If your config sets `experimental.nativeMagicString`, remove it since the option was removed. The docs now state that ES5 output is not supported.

Release notice: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### 🔺 Major Storybook 11.0.2 · 10.6.10

A UI component development tool.

**What changed** — Major version 11.0 is out. It focuses on UI development for both humans and AI agents, highlighting automated setup and upgrades, typesafe stories, fast component testing and agentic UI review. The cleanup is just as large. It requires Node.js 22.12 or later and TypeScript 5.9 or later, supports only Angular 21 and later, and removes support for Create React App, Yarn PnP and test-runner, as well as the `storybook ai` command. Deprecated APIs such as `ExternalDocs`, `viewport.defaultViewport`, `argTypes` `defaultValue`, and `argTypes` in the render and decorator context were removed, and `@storybook/nextjs` is deprecated with removal planned for 12. 11.0.2 brings performance improvements in the Vitest addon and the Vite builder and fixes the dev server growing in memory on every edit, and 10.6.10 fixes the import order of the React Native entrypoint.

**What to check when upgrading** — This is a breaking release a major version above the baseline (10.4). Align your Node.js and TypeScript versions first, then check the results of the automigrations applied by the upgrade command and whether you use any removed APIs before upgrading. If you test stories with test-runner, its support has ended, so prepare to move to another approach such as the Vitest addon.

Release notice: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Vue Router 5.6.1 · 5.6.0

A Vue.js routing library.

**What changed** — 5.6.0 rewrites the experimental data loaders. `defineColadaLoader()` now takes a function that returns Pinia Colada query options, loader options such as `lazy`, `server` and `errors` move to the last argument, and the data loaders' `commit` option was removed, leaving `'after-load'` as the only behavior. Path case sensitivity (`caseSensitive`) now defaults to `false` and warns when unset, and the unplugin gained a `trailingSlash` option. 5.6.1 skips in-component guards during SSR and fixes segment decoding in PascalCase route names.

**What to check when upgrading** — If you use the experimental data loaders (`defineColadaLoader`, `defineBasicLoader`), you need to update the call shape and the `commit` option. If you don't use that feature, you can upgrade as is.

Release notice: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## Wrapping Up

Next.js brought in several experimental features with 16.5.0 (the Go server and `@next/mcp`), so it is worth watching how they change in the next minor. Storybook's change history states that `@storybook/nextjs` is planned for removal in 12.

Three releases were left out of the body because we could not confirm their changes (skipped): Oxfmt 0.81.0 (its CHANGELOG says "No significant changes"), Visual Studio Code 1.149.0 (no readable release notes, and the change history was too large to summarize), and Terraform 1.17.3 (its CHANGELOG entry is empty and the change history contains only Go 1.26.11 and OpenTelemetry dependency updates).

The 11 failed checks are sources based on official websites that we could not read because the hosts are blocked on the session network (proxy 403): Expo SDK, GraalVM, JDK, Android, Boundary, Cursor, GitButler, Manus, Swift, Ubuntu and Xcode.

Method: based on npm/PyPI/git tags (GitHub release bodies not accessed)
