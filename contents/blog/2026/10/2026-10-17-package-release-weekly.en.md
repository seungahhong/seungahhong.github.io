---
layout: post
title: Weekly Package Releases — 2026-10-17
date: 2026-10-17
published: 2026-10-17
updated: 2026-12-13
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/17/thumbnail.en.png'
github: ''
---

## ✍️ Summary

Next.js 16.4.1 and 15.5.28 are security releases fixing a critical unauthenticated remote code execution flaw in the image optimization API, and more security patches followed in Grafana (4 CVEs), Storybook (10 hardening changes) and podman (CVE-2026-107935). React Native 0.88.0 ships several breaking changes (changes that require updating existing code), so check before upgrading.

## This Week at a Glance

The period is 2026-10-10 to 2026-10-17 (KST). Of the 87 tracked packages, 31 had a new stable release.

| Package | Version | Release notes | Changes |
|---|---|---|---|
| Node.js | v26.12.0 (Current) · v24.22.0 (LTS) | [Yes](https://github.com/nodejs/node/releases/tag/v26.12.0) | Synchronous ES module loading, config file stabilized / new crypto APIs |
| Zed | v1.24.2 · v1.23.3 | [Yes](https://github.com/zed-industries/zed/releases/tag/v1.24.2) | Git tag creation, binary about 23% smaller |
| pnpm | v12.14.0 · v11.28.6 · v10.34.7 | [Yes](https://github.com/pnpm/pnpm/releases/tag/v12.14.0) | Remote cache and other features, publish token security fix |
| Electron | v44.9.0 · v44.8.0 · v43.8.0 · v42.11.15 | [Yes](https://github.com/electron/electron/releases/tag/v44.9.0) | Linux notification buttons, stability fixes |
| Oxfmt | v0.73.0 | [Yes](https://github.com/oxc-project/oxc/releases/tag/oxfmt_v0.73.0) | `associations` setting, Astro support |
| Oxlint | v1.88.0 | [Yes](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.88.0) | LSP config error display, new rule option |
| Next.js | v16.4.2 · v15.5.28 | [Yes](https://github.com/vercel/next.js/releases/tag/v16.4.1) | Critical RCE fix |
| Nuxt UI | v4.12.0 | [Yes](https://github.com/nuxt/ui/releases/tag/v4.12.0) | New `Chart` component |
| FastAPI | 0.143.3 (3 patches) | [Yes](https://github.com/fastapi/fastapi/releases/tag/0.143.3) | Stream serialization and other bug fixes |
| Grafana | 13.2.4 · 13.1.8 · 13.0.11 · 12.4.13 | [Yes](https://github.com/grafana/grafana/releases/tag/v13.2.4) | Security patch for 4 CVEs |
| Grafana Tempo | v3.0.4 | [Yes](https://github.com/grafana/tempo/releases/tag/v3.0.4) | CVEs fixed via Go update, panic fix |
| React Native | 0.88.0 | [Yes](https://github.com/react/react-native/releases/tag/v0.88.0) | Variable fonts, many breaking changes |
| Angular | 22.2.3 · 20.3.34 | [Yes](https://github.com/angular/angular/releases/tag/v22.2.3) | Prototype pollution defenses, wider XSRF coverage |
| ESLint | v10.13.0 | [Yes](https://github.com/eslint/eslint/releases/tag/v10.13.0) | Three rules check more code |
| Nuxt | v4.6.2 (2 patches) | [Yes](https://github.com/nuxt/nuxt/releases/tag/v4.6.2) | Server route rules ignore case |
| Prettier | 3.9.10 | [Yes](https://github.com/prettier/prettier/releases/tag/3.9.10) | Faster Markdown table parsing |
| Rspack | v2.2.9 | [Yes](https://github.com/web-infra-dev/rspack/releases/tag/v2.2.9) | Better chunk splitting, smaller binary |
| Turborepo | v2.11.9 (2 patches) | [Yes](https://github.com/vercel/turborepo/releases/tag/v2.11.9) | Adds `turbo setup` and `turbo exec` |
| Visual Studio Code | 1.141.1 | None | MCP sandbox approval isolation fix |
| Vitest | v5.0.5 (2 patches) · v4.1.12 | [Yes](https://github.com/vitest-dev/vitest/releases/tag/v5.0.5) | Cache dir marker, browser instance changes |
| Argo CD | v3.5.5 · v3.4.11 · v3.3.16 | [Yes](https://github.com/argoproj/argo-cd/releases/tag/v3.5.5) | CMP and hydrator bug fixes |
| KubeVirt | v1.9.1 | [Yes](https://github.com/kubevirt/kubevirt/releases/tag/v1.9.1) | Hotplug restriction, alert config change |
| ollama | v0.40.6 (3 patches) | [Yes](https://github.com/ollama/ollama/releases/tag/v0.40.6) | Decision models, new models |
| podman | v6.1.4 · v5.8.9 | [Yes](https://github.com/podman-container-tools/podman/releases/tag/v6.1.4) | gvproxy CVE fixed, WSL 3 fix |
| React Native Skia | v3.6.1 · v3.5.0 · v3.4.4 | [Yes](https://github.com/wcandillon/react-native-skia/releases/tag/v3.6.1) | Snapshot view API removed, `onSize` deprecated |
| Rolldown | v1.2.14 | [Yes](https://github.com/rolldown/rolldown/releases/tag/v1.2.14) | `output.charset`, re-export fixes |
| Rust | 1.99.1 | [Yes](https://github.com/rust-lang/rust/releases/tag/1.99.1) | FFI `bool` return and other fixes |
| Storybook | v10.6.2 · v9.1.21 · v8.6.19 | [Yes](https://github.com/storybookjs/storybook/releases/tag/v10.6.2) | 10 security hardening changes, Preact 11 support |
| Terraform | v1.16.6 | [Yes](https://github.com/hashicorp/terraform/releases/tag/v1.16.6) | CVE-2026-78669 fixed |
| Ubuntu | 26.10 Stonking Stingray | [Yes](https://ubuntu.com/blog/canonical-releases-ubuntu-26-10-stonking-stingray) | GNOME 51, kernel 7.3, Sequoia PGP |
| React | 19.3.1 · 19.2.9 · 19.1.10 · 19.0.9 | [Yes](https://github.com/react/react/releases/tag/v19.3.1) | RSC transport protocol improvements |

## Changes by Package

### Node.js v26.12.0 (Current) · v24.22.0 (LTS)

The JavaScript runtime for servers.

- **v26.12.0 (Current)**
  - Adds `websocketMask()`/`websocketUnmask()` to HTTP
  - Loads most ES modules synchronously
  - `process.finalization` moved to RC stage
  - The config file feature moved to stable
  - SQLite throws an exception instead of crashing on oversized strings
  - Fixed `AbortSignal.any()` leaks
  - Fixed a querystring decoding bug
  - Now throws an exception in environments without WebAssembly or RX support (a semver-minor item)
- **v24.22.0 (LTS)**
  - Adds `crypto.parsePKCS12()`
  - Adds a general MAC API
  - Adds SIV/GCM-SIV cipher modes
  - Adds `util.throttle`/`util.debounce`
  - Adds SQLite `StatementSync.close()`
  - Fixed an HTTP/2 write deadlock
  - Fixed a Windows `rmSync` issue
  - Non-FIPS WebCrypto paths are disabled in FIPS mode (the US government cryptography certification standard)
  - `Server.prototype._listen2` in `net` and the HTTP/2 `aborted` property are marked deprecated (scheduled for removal)
- npm bumped to 11.19.1

Release notes: [v26.12.0](https://github.com/nodejs/node/releases/tag/v26.12.0) · [v24.22.0](https://github.com/nodejs/node/releases/tag/v24.22.0)

### Zed v1.24.2 · v1.23.3

A fast code editor written in Rust.

- **v1.24.2**
  - Adds a Git tag creation command
  - Adds dragging terminal tabs into the Agent Panel
  - Adds `file_finder.prefill_query_from_selection` to prefill the file finder from selected text
  - Adds a Go test button
  - Adds Markdown/Mermaid font settings
  - Adds Gerrit/Gitiles permalinks
  - Adds custom Amazon Bedrock model configuration
  - The Linux x86_64 binary is about 23% smaller and starts faster
  - Fixed a crash while editing inlay hints, broken Linux emoji fonts and a hang in remote project search
- **v1.23.3 (patch for the previous stable line)**
  - Fixed the Markdown preview font, worktree handling in edit predictions and the Threads Sidebar transparent background
  - Updates Node.js to the latest v24 LTS
  - Adds opt-in telemetry for the agent checkpoint feature that runs only with consent

Release notes: [v1.24.2](https://github.com/zed-industries/zed/releases/tag/v1.24.2) · [v1.23.3](https://github.com/zed-industries/zed/releases/tag/v1.23.3)

### pnpm v12.14.0 · v11.28.6 · v10.34.7

A Node.js package manager.

- **v12.14.0**
  - Adds a `sideEffectsCache.exclude` setting to drop packages from the build cache when their cache key can't be built because they depend on system libraries
  - `pnpm install` skips the daily update check if it finishes first
- **v12.13.0**
  - Adds the `pnpm profile` and `pnpm token` commands
  - Adds a `storeIndexFormat: files` setting for network file systems
- **v12.12.x**
  - Adds a remote cache for task results and dependency builds
  - Adds an `addMissingPeerTypes` setting
  - Adds `pnpm dist-tag` with OIDC authentication
  - Adds a `tool:` protocol for download tools
  - `pnpm publish` checks the token audience against the registry
- **v11.28.6** — security fix: `pnpm publish` uses a CI identity token only when its audience (the target the token is meant for) matches the destination registry
- **v10.34.7** — switching to the pnpm version named in `packageManager` now works even when a mirror strips or re-signs npm signatures

Release notes: [v12.14.0](https://github.com/pnpm/pnpm/releases/tag/v12.14.0) · [v11.28.6](https://github.com/pnpm/pnpm/releases/tag/v11.28.6) · [v10.34.7](https://github.com/pnpm/pnpm/releases/tag/v10.34.7)

### Electron v44.9.0 · v44.8.0 · v43.8.0 · v42.11.15

A platform for building desktop apps with web technology.

- **v44.9.0**
  - Adds an app shim on macOS to show a window under another app's Dock icon
  - Windows opened via a link now use the opener's session and `webPreferences`
  - `setCertificateVerifyProc` now applies to requests sent at the same time as the first one
- **v44.8.0**
  - Adds Linux notification action buttons
  - Fixed `net.fetch` failing after a Network Service restart
  - Fixed lost `utilityProcess` messages
  - Fixed `win.isFullScreen()` returning a stale value on Windows
  - Updates to Chromium 152.0.7977.167 and Node.js v24.22.0
- **v43.8.0 · v42.11.15** — backport patches fixing Linux GTK crashes, missed background clicks on macOS, `net.fetch` failures and lost `utilityProcess` messages

Release notes: [v44.9.0](https://github.com/electron/electron/releases/tag/v44.9.0) · [v44.8.0](https://github.com/electron/electron/releases/tag/v44.8.0) · [v43.8.0](https://github.com/electron/electron/releases/tag/v43.8.0) · [v42.11.15](https://github.com/electron/electron/releases/tag/v42.11.15)

### Oxfmt v0.73.0

A JavaScript/TypeScript formatter.

- `associations` setting added — specify a language per file path
- Astro support added (LSP, `prettier-plugin-astro`, `--migrate prettier`)
- Display of LSP root config errors added
- New TOML formatter crate included
- Fixed symlinked config file discovery, CSS-in-JS placeholder handling and `export default` line breaks
- The behavior of `--migrate prettier` (the feature that moves your Prettier config over) changed — marked breaking

Release notes: [oxfmt_v0.73.0](https://github.com/oxc-project/oxc/releases/tag/oxfmt_v0.73.0)

### Oxlint v1.88.0

A JavaScript/TypeScript linter.

- The LSP shows config errors to the client
- The `prefer-query-selector` rule gains an `allowWithVariables` option
- `sort-keys` uses the same natural sort as ESLint
- `prefer-bigint-literals` no longer auto-fixes when precision would be lost
- Fix to follow symlinked configs
- Fix to set stderr to blocking
- Two changes to how comment positions are stored (the AST) are marked breaking — they affect users who use the parser API directly

Release notes: [oxlint_v1.88.0](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.88.0)

### Next.js v16.4.2 · v15.5.28

A server-rendered React framework.

- **v16.4.1 (10-14, security-only)**
  - Fixed unauthenticated remote code execution when a `use cache` function returns a typed array (Critical, GHSA-673q-mjm6-r5xr)
  - Fixed unauthenticated remote code execution in the Image Optimization API with SVG (Critical, GHSA-2464-fhr4-w9xw)
  - Fixed a denial of service in App Router Server Actions (High, GHSA-p3m5-59mp-jv5r)
- **v15.5.28** — fixes the SVG image optimization RCE and the Server Actions denial of service
- **v16.4.2 (10-15, Turbopack-focused backport)**
  - Fixed turbo-tasks snapshot consistency
  - Fixed lazy dynamic import chunk conflicts
  - Ignores realpath errors in module resolution (same as Node.js)
  - Fixed a GC path

Release notes: [v16.4.1](https://github.com/vercel/next.js/releases/tag/v16.4.1) · [v16.4.2](https://github.com/vercel/next.js/releases/tag/v16.4.2) · [v15.5.28](https://github.com/vercel/next.js/releases/tag/v15.5.28)

### Nuxt UI v4.12.0

A UI component library for Nuxt/Vue.

- New `Chart` component based on TanStack Charts added (line, area, bar, donut, server-rendered SVG) — `@tanstack/charts` is an optional peer dependency, so install it only if you use charts
- With `@nuxtjs/i18n`, `App` follows the locale automatically — following the i18n integration guide, it is better to remove `import * as locales` and the manual `:locale` binding on `UApp`
- Several components gain props and events
- Page JS shrinks by up to 27%
- Overlays load lazily
- Fixed bugs in SelectMenu, Table, Drawer and others, and accessibility labels

Release notes: [v4.12.0](https://github.com/nuxt/ui/releases/tag/v4.12.0)

### FastAPI 0.143.3 (3 patches)

A Python web framework.

- **0.143.3** — fixes problems serializing non-finite floating-point values such as NaN and Infinity in JSONL and SSE streams
- **0.143.2** — fixes frontend fallback file checks being blocked, and includes translation updates and dependency updates
- **0.143.1** — fixes route metadata missing from `iter_route_contexts()`

Release notes: [0.143.3](https://github.com/fastapi/fastapi/releases/tag/0.143.3)

### Grafana 13.2.4 · 13.1.8 · 13.0.11 · 12.4.13

A metrics dashboard tool.

- **13.2.4 · 13.1.8 · 13.0.11** — fix CVE-2026-15577, CVE-2026-33374, CVE-2026-93294 and CVE-2026-95502
- **12.4.13** — fixes the same except CVE-2026-95502
- All four versions fix CVE-2026-92539 in Enterprise SCIM provisioning (automatic account sync)
- Alerting strips sensitive headers on cross-host OAuth2 redirects
- Dashboards fall back when collection deletion isn't supported
- **13.2.4 (Git Sync and provisioning improvements)**
  - Previews for unsynced folders allowed
  - Invalid resource names rejected early
  - Fork PR previews skipped

Release notes: [13.2.4](https://github.com/grafana/grafana/releases/tag/v13.2.4) · [13.1.8](https://github.com/grafana/grafana/releases/tag/v13.1.8) · [13.0.11](https://github.com/grafana/grafana/releases/tag/v13.0.11) · [12.4.13](https://github.com/grafana/grafana/releases/tag/v12.4.13)

### Grafana Tempo v3.0.4

A distributed tracing backend.

- Go updated to 1.26.9, resolving several CVEs
- Dependencies such as grpc, thrift, x/net, x/text, x/crypto and the OpenTelemetry log module updated
- Fixed a panic (abnormal termination) in `FindTraceByID` when new spans arrive for the same trace in the live-store
- Fixed a rare cache collision between instant queries and range metrics queries in the query-frontend

Release notes: [v3.0.4](https://github.com/grafana/tempo/releases/tag/v3.0.4)

### React Native 0.88.0

A framework for building mobile apps with React.

- Android supports `fontVariationSettings` (variable font axis control) for `Text` and `TextInput`
- Android supports `ArrayBuffer` in Java TurboModules
- iOS gains SceneDelegate lifecycle support and asset catalog images
- Synced to React 19.3.0 and Metro 0.87.0, and Hermes is updated
- `shell-quote` bumped to 1.8.4, resolving CVE-2026-9277
- **Breaking changes**
  - Inlining `Platform.OS` and `Platform.select` in Babel now needs the extra `inlinePlatform` option
  - The minimum Metro version is 0.87.1
  - Android `ArrayBuffer` is valid only during a synchronous call — copy it if you need it longer
  - The `experimental_` prefix is removed from `backgroundSize`, `backgroundPosition` and `backgroundRepeat`
  - `RCT`-prefixed names are dropped from some core component view configs
  - The C++ `UIManager::startSurface` signature changed
- **Deprecated items include**
  - Android `InputAccessoryView`
  - `react-native/Libraries/Core/InitializeCore` (use `react-native/setup-env`)
  - `fabricEnabled` on `ReactFragment`

Release notes: [v0.88.0](https://github.com/react/react-native/releases/tag/v0.88.0)

### Angular 22.2.3 · 20.3.34

A JavaScript framework.

- **22.2.3**
  - Stronger defenses against prototype pollution (an attack that tampers with an object's base properties) in common's parameter encoding and the compiler's JIT compilation
  - compiler — adds dot support in class binding names and popover attribute binding
  - compiler — fixes comment scope handling and an equality comparison error
  - core — fixes event replay conflicts when two apps share an `APP_ID`
  - core — fixes an error destroying embedded views mid-animation
  - forms — reduces unnecessary change detection on blur
- **20.3.34**
  - Fixed an i18n flag leak on errors
  - XSRF protection applied to same-origin absolute URL requests — requests to the same server by absolute URL now carry the XSRF header

Release notes: [v22.2.3](https://github.com/angular/angular/releases/tag/v22.2.3) · [v20.3.34](https://github.com/angular/angular/releases/tag/v20.3.34)

### ESLint v10.13.0

A JavaScript code analysis tool.

- **Three rules now check more code**
  - `no-use-before-define` — also reports references inside IIFEs (immediately invoked function expressions)
  - `no-obj-calls` — catches `globalThis` used like a callable object
  - `no-unsafe-optional-chaining` — also checks `yield*` expressions
  - Existing code may produce new warnings
- Fixed `let` being declared twice when `no-var` and `one-var` autofixes were combined
- `no-redeclare` skips scanning variables with a single declaration, making it faster

Release notes: [v10.13.0](https://github.com/eslint/eslint/releases/tag/v10.13.0)

### Nuxt v4.6.2 (2 patches)

A server-rendered Vue.js framework.

- **v4.6.1** — Nitro (Nuxt's server engine) now builds the web-standard view of the request event only on first access (performance improvement)
- **v4.6.2**
  - Server island (partial components rendered on the server) head output follows `useHeadSafe` rules
  - Server route rules match case-insensitively by default
  - Fixed page transition and navigation error state handling
- Dev server error overlay behavior changed

Release notes: [v4.6.2](https://github.com/nuxt/nuxt/releases/tag/v4.6.2) · [v4.6.1](https://github.com/nuxt/nuxt/releases/tag/v4.6.1)

### Prettier 3.9.10

A code formatter.

- The library that parses Markdown tables (micromark-extension-gfm-table) is updated, fixing a table parsing performance problem — formatting that was slow on documents with many large tables improves

Release notes: [3.9.10](https://github.com/prettier/prettier/releases/tag/3.9.10)

### Rspack v2.2.9

A web bundler written in Rust.

- Chunk splitting algorithm (splitting code into multiple files) improved — fewer modules duplicated across chunks, so bundles may get smaller
- Compressing browser list data shrank the native binary by 2.13MB (3.08%)
- Many performance optimizations
- Many fixes for CSS, lazy compilation, the file watcher and types
- `xxhash-rust` bumped to v0.8.16 — marked as a security fix

Release notes: [v2.2.9](https://github.com/web-infra-dev/rspack/releases/tag/v2.2.9)

### Turborepo v2.11.9 (2 patches)

A build system for JavaScript/TypeScript monorepos.

- `turbo setup` greatly expanded — installs and verifies tools such as Node, pnpm, Yarn, Bun, npm, uv/Python, Rust and Go
- New `turbo exec` — runs commands in a managed environment
- Shell hooks for bash, zsh, fish and PowerShell added
- Root-only setup policy in `turbo.json` added
- `turbo.lock` entries added
- Windows x64 support added
- Unix shell hooks are no longer installed automatically
- The option controlling setup lifecycle scripts was removed
- Task output is preserved after a non-zero exit
- Fixed a crash caused by non-UTF-8 arguments
- Fixed blocked Git metadata writes during cache restore
- Performance improvements

Release notes: [v2.11.9](https://github.com/vercel/turborepo/releases/tag/v2.11.9)

### Visual Studio Code 1.141.1

Microsoft's code editor.

- MCP (AI tool integration protocol) sandbox permission approval isolation fix, referencing MSRC (Microsoft Security Response Center) case 138669 — root sandbox settings are limited to shared deny rules and approvals are scoped to the requesting server

Release notes: None (tag: [1.141.1](https://github.com/microsoft/vscode/releases/tag/1.141.1))

### Vitest v5.0.5 (2 patches) · v4.1.12

A unit test framework built on Vite.

- **v5.0.4**
  - Marks the cache directory with `CACHEDIR.TAG` (experimental)
  - Adds a `test.ui.theme` option
  - Adds zoom/fit controls in the trace view
  - Adds a count of affected tests with `--changed`
  - Running browser instances like workers reduced the default instance count — there is a warning that a custom `maxWorkers` can hurt performance
  - `fsModuleCache` is enabled by default
- **v5.0.5**
  - Fix to keep Vite's default `fs.deny` rules
  - Fixed quoted filename handling in `--changed`
  - Fix to run hook cleanup even when a later hook fails
- **v4.1.12** — backports one fix that makes manual mocks and redirect mocks more robust

Release notes: [v5.0.5](https://github.com/vitest-dev/vitest/releases/tag/v5.0.5) · [v4.1.12](https://github.com/vitest-dev/vitest/releases/tag/v4.1.12)

### Argo CD v3.5.5 · v3.4.11 · v3.3.16

A Kubernetes deployment (GitOps) tool.

- **Backported bug fixes (all three lines)**
  - Stale manifests and goroutine leaks in the Reposerver after a CMP (config management plugin) failure
  - Hydrator ref lock error retries and reporting of permanent note-push failures
  - The OCI tag list cache
  - The untar check on symlink target paths
  - The CronWorkflow schedule time format
  - URL routing for the write repo (creds) endpoint
- Dependencies such as go-git, grpc 1.84.0, oras-go 2.6.2 and Go 1.26.9 updated

Release notes: [v3.5.5](https://github.com/argoproj/argo-cd/releases/tag/v3.5.5) · [v3.4.11](https://github.com/argoproj/argo-cd/releases/tag/v3.4.11) · [v3.3.16](https://github.com/argoproj/argo-cd/releases/tag/v3.3.16)

### KubeVirt v1.9.1

An add-on for managing virtual machines on Kubernetes.

- Stops guests from unplugging core PCI devices such as disks, memory balloon, RNG and watchdog via hotplug
- Recognizes the Vera Rubin GPU (10de:3041) as a Grace GPU to support passthrough
- libvirt bumped to 11.10.0-19.el9
- Windows VMs with a hyperv panic device can now finish the memory dump and reboot after a crash
- Fixed a PCI passthrough regression on kernels without the VFIO CDEV option
- Fixed VM restore failures
- The OrphanedVirtualMachineInstances and VirtLauncherPodsStuckFailed alerts now require cluster-scoped namespace labels
- The backend storage PVC for VMs with CBT enabled grows by 1Gi

Release notes: [v1.9.1](https://github.com/kubevirt/kubevirt/releases/tag/v1.9.1)

### ollama v0.40.6 (3 patches)

A tool for running open models locally.

- **v0.40.4** — `ollama run` can run decision models (models for yes/no questions, classification and scoring), for example `ollama run nimble --ask ...`
- **v0.40.5** — adds the Nemotron 3.5 Super (120B) and Bolt (74B) models
- **v0.40.6**
  - Fixes orphaned Windows runner processes
  - Adds GGUF q2_0 tensor type support
  - Adds cloud clef execution
- `ollama launch` now works on usage credits without a paid plan
- Fixed Responses API custom tool call errors
- Fixed a multimodal embedding problem
- MLX runner stability improved
- The question key in `--ask` mode changed to an identifier style

Release notes: [v0.40.6](https://github.com/ollama/ollama/releases/tag/v0.40.6)

### podman v6.1.4 · v5.8.9

A container engine.

- **Both versions**
  - Fixed Podman not working on WSL 3 (#29749)
  - Resolved CVE-2026-107935 by bumping gvproxy (a network proxy component) to v0.9.0
- **v6.1.4** — updates to Buildah v1.45.2 and Storage v1.64.2
- **v5.8.9**
  - Updates to Buildah v1.43.5 and Storage v1.62.2
  - Fixed `podman machine start` interrupted by a signal leaving the VM in an inconsistent state on Mac

Release notes: [v6.1.4](https://github.com/podman-container-tools/podman/releases/tag/v6.1.4) · [v5.8.9](https://github.com/podman-container-tools/podman/releases/tag/v5.8.9)

### React Native Skia v3.6.1 · v3.5.0 · v3.4.4

A library that brings the Skia graphics engine to React Native.

- **v3.6.1 (including 3.6.0)**
  - Now requests the display refresh rate when drawing a SurfaceView canvas
  - v3.6.0 removed the snapshot view API (#4249)
- **v3.5.0**
  - canvaskit-wasm bumped to 0.41.1 — the new path builder adds shapes in linear time
  - On Apple platforms, pauses rendering in the background and catches up on returning to the foreground
  - The `onSize` prop is deprecated (#4244)
- **v3.4.x (3.4.0 to 3.4.4)**
  - Adds Skia Graphite and Dawn support for tvOS
  - Fixed font family style matching and a context registration error

Release notes: [v3.6.1](https://github.com/wcandillon/react-native-skia/releases/tag/v3.6.1) · [v3.5.0](https://github.com/wcandillon/react-native-skia/releases/tag/v3.5.0) · [v3.4.4](https://github.com/wcandillon/react-native-skia/releases/tag/v3.4.4)

### Rolldown v1.2.14

A JavaScript/TypeScript bundler written in Rust.

- `output.charset` option added
- With code splitting, independent ESM re-exports are routed separately per consumer
- **Fixes**
  - Initialization preservation for wrapped ESM re-exports
  - Eager loading in strict execution order mode
  - Deep reads and name collisions in namespace shims
  - Source map boundary preservation
  - Dev-mode HMR file watching
  - CommonJS top-level `this` handling
- Writing to a re-exported namespace member now reports an error
- Calling `close()` repeatedly does nothing
- oxc bumped to 0.154.0
- Bundle output may change

Release notes: [v1.2.14](https://github.com/rolldown/rolldown/releases/tag/v1.2.14)

### Rust 1.99.1

A programming language.

- Fixed the missing `wcslen` symbol on UEFI and embedded targets
- Fixed FFI (the feature for interfacing with other languages) `bool` return values being miscompiled on x86_64
- Fixed the rust-lld linker on macOS not adding the `libLLVM` search path (rpath)

Release notes: [1.99.1](https://github.com/rust-lang/rust/releases/tag/1.99.1)

### Storybook v10.6.2 · v9.1.21 · v8.6.19

A UI component development tool.

- **v9.1.21 · v8.6.19 (10 security hardening changes)**
  - Manager and preview roles separated on the dev server channel
  - Menu items stopped from sending arbitrary channel events
  - postMessage limited to known manager origins
  - iframe embedding from non-localhost origins blocked
  - Component search requests outside the project rejected
  - MCP gains host warnings and origin validation
  - Story save paths limited to inside the project root
  - Names and argument keys validated as identifiers
  - Browser file writes and command execution in Addon Vitest disabled
- **v10.6.2**
  - Supports Preact 11
  - Fixed CLI output being hidden on Yarn 1
  - Fixed the TypeScript type of `enhanceArgTypes`
  - Patches security advisories GHSA-f2ph-cmg5-wxc8 and GHSA-px85-f4q5-jh77
  - With Angular-Vite, `@analogjs/vite-plugin-angular` 2.7.3 or later is required

Release notes: [v10.6.2](https://github.com/storybookjs/storybook/releases/tag/v10.6.2) · [v9.1.21](https://github.com/storybookjs/storybook/releases/tag/v9.1.21) · [v8.6.19](https://github.com/storybookjs/storybook/releases/tag/v8.6.19)

### Terraform v1.16.6

An Infrastructure as Code tool.

- `terraform init` now correctly finds a cloud workspace selected by a tag key with mixed case
- Tests can use a deprecated output of the module under test
- Fixed an HTTP/2 resource exhaustion issue (CVE-2026-78669) — exploiting it requires a compromised registry, and the release notes describe it as outside Terraform core's security guarantees

Release notes: [v1.16.6](https://github.com/hashicorp/terraform/releases/tag/v1.16.6)

### Ubuntu 26.10 Stonking Stingray

A Linux distribution (an interim release, not LTS).

- GNOME 51
- Redesigned App Center
- dbus-broker (the default D-Bus implementation)
- Linux kernel 7.3 (Intel Xe3P, AMD Zen 6 and NVIDIA 615 support)
- Optional offline on-device speech recognition agent Myna
- Microsoft Entra ID integration
- Toolchain updated to ROCm 10.0, LLVM 22.1.6, GCC 15.2.0, Python 3.14.7, Rust 1.97.1 and Go 1.27
- **Security**
  - Sequoia PGP-based APT repository signature verification added (preparing for post-quantum signatures)
  - openCryptoki integration with ML-DSA and ML-KEM added
  - TPM-based full-disk encryption added (with an optional PIN/passphrase) — usable on devices without a hardware root of trust
- Existing components replaced, such as GnuPG by Sequoia PGP and the completed move to Rust-based coreutils

Release notes: [Canonical releases Ubuntu 26.10](https://ubuntu.com/blog/canonical-releases-ubuntu-26-10-stonking-stingray)

### React 19.3.1 · 19.2.9 · 19.1.10 · 19.0.9

A JavaScript UI library.

- All four versions improve the React Server Components transport protocol (the communication protocol the server and client use to exchange component data)

Release notes: [19.3.1](https://github.com/react/react/releases/tag/v19.3.1) · [19.2.9](https://github.com/react/react/releases/tag/v19.2.9) · [19.1.10](https://github.com/react/react/releases/tag/v19.1.10) · [19.0.9](https://github.com/react/react/releases/tag/v19.0.9)
