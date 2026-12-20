---
layout: post
title: Weekly Package Releases — 2026-12-20
date: 2026-12-20
published: 2026-12-20
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/20/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Kubernetes 1.38.0 took DRA device taints to GA and shipped several changes that need action before upgrading, while Istio, Argo CD, Next.js, Hono and ClickHouse shipped security fixes against authorization bypasses and path escapes.

## This Week at a Glance

The period is 2026-12-13 ~ 2026-12-20 (KST). Of the 87 tracked packages, 30 had new changes.

| Package | Version | Release notice | Changes |
|---|---|---|---|
| Node.js (JavaScript runtime) | v26.15.1 (LTS) | [Yes](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.15.1) | Permission model for `sqlite`, QUIC and TLS stability fixes, `stream/iter` speedups |
| astro (JavaScript web framework) | 7.5.2 | [Yes](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | Island hydration with CSP on, duplicate `memoryCache()` revalidation fixed |
| ClickHouse (columnar database) | v26.8.70.13-lts (7 patches) · v26.3.80.13-lts (3 patches) | [Yes](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.8.70.13-lts.md) | UDFs that hijack built-in names blocked, privilege bypasses and Iceberg corruption fixed |
| Zed (code editor) | v1.33.0 | None | Safeguards for deep-link prompts, preselected LSP completions, themed Mermaid |
| pnpm (Node.js package manager) | 12.30.1 (2 patches) | [Yes](https://github.com/pnpm/pnpm/blob/v12.30.0/.changeset/changelogs/pnpm%4012.30.0.md) | Tool installs, `add --save-tool`, security patches via configDependencies, optional dependency errors |
| 🔺 Major Electron (desktop app platform) | 45.8.2 · 44.13.3 · 43.10.1 | None | Chromium 156.0.8078.159 (45), crash reports from Linux node child processes |
| Oxfmt (JS/TS formatter) | 0.83.0 | [Yes](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md) | Breaking: formats `.astro` files natively |
| Next.js (server-rendering React framework) | 16.5.3 (2 patches) | None | Stricter Sharp input checks in `next/image`, `ImageResponse` defaults to `resvg` |
| Nuxt UI (UI library) | 4.13.3 | None | Prose components ignore script links |
| TypeScript (JavaScript transpiler) | 7.1.2 | None | First stable 7.1 release, content mapper crash fixes, `getSymbolFlags` in the API |
| FastAPI (Python web framework) | 0.168.3 (3 patches) | [Yes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | `Depends(max_concurrency=...)` with postponed annotations fixed, FastAPI skill expanded |
| React Native (mobile app framework) | 0.89.1 | [Yes](https://github.com/facebook/react-native/blob/main/CHANGELOG.md) | DevTools redirect reporting, lost Fast Refresh hook signatures and OkHttp 5 crash fixed |
| Vite (frontend build tool) | 8.4.4 (2 patches) | [Yes](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | `chunkImportMap.include` support, better error positions, bundled dev fixes |
| Angular (JavaScript framework) | 22.3.4 · 21.2.28 | [Yes](https://github.com/angular/angular/blob/main/CHANGELOG.md) | Signal Forms, router error boundary and `toSignal` fixes, domino update in 21 |
| 🔺 Major Hono (web framework for the edge) | 5.0.3 | None | SSG symlink escape, path check on `rewriteRequestPath` in `serveStatic` |
| Istio (service mesh) | 1.32.2 · 1.31.6 · 1.30.10 | None | Security fixes: ambient authz fail open, SDS secret exposure, loopback JWKS blocked |
| Kubernetes (container orchestration) | v1.38.0 | [Yes](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.38.md) | DRA device taints GA, ML-DSA token signing, action-required changes such as removed feature gates |
| Prettier (code formatter) | 3.10.3 | [Yes](https://github.com/prettier/prettier/blob/main/CHANGELOG.md) | Fixed an extra semicolon after a `prettier-ignore`d export declaration |
| React Router (React routing library) | 8.5.5 | [Yes](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md) | Redirects with three or more slashes rejected, `<Links crossOrigin>` on preloads |
| Turborepo (JS/TS build system) | 2.11.17 (3 patches) | None | Interactive task picker in `turbo run`, `--affected` fixes, bounded analysis work |
| Visual Studio Code (editor) | 1.151.1 · 1.151.0 | None | Agent handoffs, experimental MCP Servers panel, `${pathListSeparator}` variable |
| Argo CD (Kubernetes deployment tool) | v3.6.7 · v3.5.13 · v3.4.19 | None | Badge SVG escaping, extension header forwarding blocked, Helm post-renderer refused |
| Base UI (UI component library) | 1.10.0 | [Yes](https://github.com/mui/base-ui/blob/master/CHANGELOG.md) | Listbox and Password Field (preview), Select filtering, popup focus fixes |
| 🔺 Major Bazel (build tool) | 9.4.0 | [Yes](https://github.com/bazelbuild/bazel/blob/9.4.0/CHANGELOG.md) | `--inject_module` and `--watch_registry`, `--run_under=` change, proxy auth header leak fixed |
| Dragonfly (P2P file distribution and image acceleration) | v2.5.5 | None | Scheduler `ListPeers` and image manifest APIs, Redis TLS config applied |
| ollama (run open models locally) | v0.40.25 (3 patches) | None | GLM 5.3, Nemotron 3.5 and more models, OpenAI and Anthropic compatible API fixes |
| Rolldown (JS/TS bundler) | 1.5.1 | [Yes](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | Wider `import.defer()` support, import glob `phase` option, many CJS and code-splitting fixes |
| Spring AI (Spring AI framework) | 2.1.1 · 2.0.4 | None | MCP session and request size limits, vector store filter escaping |
| 🔺 Major Storybook (UI component workshop) | 11.0.7 (2 patches) · 10.6.11 · 9.1.22 · 8.6.20 | [Yes](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | docgen memory 4.4GB→1.5GB, MCP Apps support removed, `storybook.lock` records |
| Vue Router (Vue.js routing library) | 5.7.6 (5 patches) | [Yes](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | Experimental router breaking: `linkClass`, `?q` and `?q=` treated the same |

## Changes by Package

### Node.js v26.15.1

A JavaScript runtime.

- **Permission model**
  - The permission model now applies to `sqlite`'s `Database`
  - `permission.drop()` rejects an empty reference and drops fs grants regardless of the path's current type
- **QUIC**
  - Fixed the process aborting on a handshake failure in `connect()`
  - Servers now honor the `enableEarlyData` option
  - Fixed a per-session SSL leak and lost stream FINs
- **TLS and HTTP**
  - Sockets are destroyed after fatal TLS errors
  - The HTTP agent no longer reuses expired free sockets
  - HTTP/2 now sends RST_STREAM before emitting `'aborted'`
- `fs.mkdir({ recursive: true })` now reports `EROFS` on read-only file systems
- Restored stack traces of `readFile`, `writeFile` and `stat` errors in `fs/promises`
- Added a source map scopes decoder
- Swapped the order of `stream/iter` result fields, plus many speedups that drop async generators from its internals
- Fixed a hang while joining workers in `process.exit()` and `node --run` aborting on file system errors

Release notice: [CHANGELOG_V26.md](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md#26.15.1)

### astro 7.5.2

A JavaScript web framework.

- Fixed islands from renderers with an inline hydration script (such as `@astrojs/solid-js`) failing to hydrate with `security.csp` on — the script hash is now added to `script-src` automatically
- Fixed prefetching throwing a `TypeError` in browsers where `navigator.connection` is `null`, such as Samsung Internet
- Fixed a slowdown at the end of static builds with many redirects and generated pages
- Fixed `memoryCache()` starting a separate background revalidation for every request to a stale entry — only one runs per entry during the `swr` window

Release notice: [packages/astro/CHANGELOG.md](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### ClickHouse v26.8.70.13-lts · v26.3.80.13-lts

A columnar database.

- **Security and privileges**
  - Fixed a SQL UDF whose name differs from a built-in only in letter case (`CREATE FUNCTION UPPER ...`) replacing the built-in in every user's queries and row policy filters — now refused with `FUNCTION_ALREADY_EXISTS`, and a function already stored that way is no longer used
  - Fixed the `/processors-profile` page re-analyzing another user's query with the viewer's privileges
  - Fixed query IDs on the `/jemalloc` page being inserted into SQL and inline script
  - Fixed a revoked `SOURCES` privilege coming back after a restart for users and roles stored as a privilege list — for lists stored by an older version, repeat the `REVOKE` after upgrading
  - (26.3) Fixed `CREATE TABLE dst AS src` bypassing row policies or inheriting credentials, and `http` authentication letting credentials log in as a user `a:b`
- Fixed Iceberg table corruption when a catalog accepts an INSERT commit but its response is lost
- `ARRAY JOIN` on an Array(Tuple) column now reads only the elements the query uses
- Fixed server crashes with the Cassandra dictionary, very deep expressions and `system.contributors`

Release notice: [v26.8.70.13-lts.md](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.8.70.13-lts.md) · [v26.3.80.13-lts.md](https://github.com/ClickHouse/ClickHouse/blob/master/docs/changelogs/v26.3.80.13-lts.md)

### Zed v1.33.0

A code editor.

- Stronger safeguards for agent prompts imported via deep links
- Support for deferred tools through the language model provider's tool search
- Support for preselected LSP completions
- All Mermaid diagram families render with the editor theme
- Highlighted active IME segment on Wayland, IME composition ends on mouse down on macOS
- Limits on image bytes read from files and URLs, per-window glyph cache added
- Fixed a crash in incremental JSON parsing, a panic on non-object Tailwind settings and auto-indent of pasted blocks

Release notice: None

### pnpm 12.30.1 · 12.30.0

A Node.js package manager.

- **12.30.0 new features**
  - npm packages in `devDependencies` can be installed as tools — with `dependenciesMeta.<name>.tool: true` only their commands are linked into `node_modules/.bin` and code cannot import them
  - Added `pnpm add --save-tool` — adds `crate:`, `aqua:` and `gh-release:` packages as tools
  - `configDependencies` can distribute `patchedDependencies` to share security patches, and a patch with GHSA IDs in `fixes` makes `pnpm audit` suppress those advisories
  - Added `--capability` and `--status` to `pnpm permissions`, and `approve-builds` and `ignored-builds` become its aliases
  - `skills.dirs` can be set in the global config, and a `skills.gitignore` setting was added
- **12.30.0 behavior changes**
  - `pnpm install` fails when it cannot resolve an optional dependency a project declares — with `--frozen-lockfile`, an optional dependency missing from the lockfile fails with `ERR_PNPM_OUTDATED_LOCKFILE`
  - Version ranges are read the way npm's `semver` reads them — a range npm rejects, such as `* || latest`, no longer matches every version
  - Specifiers that start with a protocol such as `npm:` are no longer read as local paths
- **12.30.0 security fixes**
  - Outside a workspace, no Python interpreter is looked up in the project's directories such as `node_modules/.bin`
  - PowerShell command shims keep `$`, backticks and quotes in paths as literal text
  - Patch files with an absolute path or a path starting with `..` are refused
- **12.30.1** — Git dependencies from repositories using the SHA-256 object format now install

Release notice: [pnpm@12.30.0.md](https://github.com/pnpm/pnpm/blob/v12.30.0/.changeset/changelogs/pnpm%4012.30.0.md) · [pnpm@12.30.1.md](https://github.com/pnpm/pnpm/blob/v12.30.1/.changeset/changelogs/pnpm%4012.30.1.md)

### 🔺 Major Electron 45.8.2 · 44.13.3 · 43.10.1

A desktop app platform.

- **45.8.x**
  - Picks up Chromium 156.0.8078.157 and 156.0.8078.159, plus one cherry-picked V8 fix
  - Restored the 45 release build that broke after a security backport
- **All three lines** — Fixed crashes from Linux node child processes not being reported on release builds

Release notice: None

### Oxfmt 0.83.0

A JS/TS formatter.

- Formats `.astro` files natively — marked as a breaking change (one that requires changing existing code), so formatting output may differ

Release notice: [npm/oxfmt/CHANGELOG.md](https://github.com/oxc-project/oxc/blob/main/npm/oxfmt/CHANGELOG.md)

### Next.js 16.5.3 · 16.5.2

A server-rendering React framework.

- **`next/image` hardening**
  - PNG chunks are validated and input dimensions limited before resizing with Sharp
  - EXIF is sanitized before it reaches Sharp
  - TIFF images skip optimization
- `ImageResponse` defaults to `resvg` instead of `sharp`
- Segment cache prefetch requests stay on the current origin
- Fixed a platform header leak in Server Action redirect chains
- A `distDir` that overlaps a served static root is rejected
- Response bodies are cancelled for HEAD requests
- `@next/mcp` is published as a public package again

Release notice: None

### Nuxt UI 4.13.3

A UI library.

- Prose components ignore script links and filter the `copy` and `avatar` keys

Release notice: None

### TypeScript 7.1.2

A JavaScript transpiler.

- The first stable release of the 7.1 line — after 7.1.0-beta and 7.1.1-rc
- Fixed content mapper crashes and project reference bugs
- Added `checker.getSymbolFlags` to the API
- Changed how `transpileModule` and `transpileDeclaration` run
- Hardened the executable path lookup (`getExePath.js`)
- Fixed language service escaping bugs

Release notice: None

### FastAPI 0.168.3 · 0.168.2 · 0.168.1

A Python web framework.

- **0.168.3** — Fixed `Depends(max_concurrency=...)` not working with postponed annotations
- **0.168.2** — The FastAPI skill includes the FastAPI Cloud and Pydantic skills
- **0.168.1** — Added an upgrade guide to the FastAPI skill

Release notice: [release-notes.md](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### React Native 0.89.1

A mobile app framework.

- **Added**
  - Network reporter APIs for React Native DevTools that report redirects (Android and iOS)
  - An iOS method to store response body previews from Swift
- **Changed**
  - Upgraded `react-devtools-core` to 8.0.0
  - iOS `ScrollView` applies safe area padding from the first frame
- **Fixed**
  - Fast Refresh losing hook signatures and non-exported components with Metro 0.83.2 and later
  - `VirtualizedList` calling `onLayout` with the layout of `ListEmptyComponent`
  - A cookie loading crash in Android apps using OkHttp 5, and the debugger staying attached to the previous Metro after switching dev servers

Release notice: [CHANGELOG.md](https://github.com/facebook/react-native/blob/main/CHANGELOG.md)

### Vite 8.4.4 · 8.4.3

A frontend build tool.

- **8.4.3**
  - Support for Rolldown's `chunkImportMap.include`
  - Glob parse errors point at the offending argument
  - Worker output is isolated per build environment
  - A preview server that fails to start is closed
- **8.4.4**
  - Worker option and `/public` import errors point at the source position
  - Imported assets are watched in bundled mode
  - `server.sourcemapIgnoreList` also applies to `ignoreList`

Release notice: [packages/vite/CHANGELOG.md](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.3.4 · 21.2.28

A JavaScript framework.

- **22.3.4**
  - Fixed error boundaries not catching child errors when the parent route is reused
  - `toSignal` unsubscribes when it fails its `requireSync` check
  - Fixed Signal Forms resetting sibling touched and dirty state, and min and max validation of non-finite values
  - Fixed `NgOptimizedImage` fetching lazy images after it is destroyed
- **21.2.28** — Updated domino in `platform-server` to the latest version

Release notice: [CHANGELOG.md](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### 🔺 Major Hono 5.0.3

A web framework for the edge.

- SSG no longer writes through a symlink that points outside the output directory
- `serveStatic` also checks the path returned by `rewriteRequestPath`

Release notice: None

### Istio 1.32.2 · 1.31.6 · 1.30.10

A service mesh.

- **Security fixes**
  - Fixed authorization policies and PeerAuthentication with an empty selector failing open in ambient mode
  - Fixed SDS serving other clusters' secrets to unbound cluster claims
  - Loopback addresses are blocked by default when fetching JWKS URIs
  - Fixed istiod memory growing from client-reported Istio versions
  - Tar entry sizes are bounded in wasm module extraction
- Populated the DNS name table for gateways, and Gateway API status refreshes after revision tag changes
- (1.32) Fixed managed gateway reconciliation stalling on Kubernetes 1.36, and improved ztunnel L7 authz deny behavior

Release notice: None

### Kubernetes v1.38.0

Container orchestration.

- **New features**
  - DRA device taints and device taint rules are GA
  - `DRANodeAllocatableResources` is Beta — off by default, on when `--min-compatibility-version` is 1.38 or later
  - ServiceAccount tokens signed with ML-DSA (post-quantum signature) keys are Beta (on by default), and kubeadm and client-go support ML-DSA keys
  - Autocompletion for `kubectl explain`
  - kube-proxy detects iptables-legacy vs iptables-nft itself — custom images no longer need iptables-wrapper
  - `ConsistentGetFromCache`, `WatchFromStorageWithoutPrevKV` and `OpenAPIV2LazyBuild` are Beta (on by default), reducing API server and etcd load
- **Action required before upgrading**
  - Remove settings that set the `DRADeviceTaints` and `DRADeviceTaintRules` gates to false
  - The `PodSchedulingReadiness` and `SeparateTaintEvictionController` feature gates were removed — delete them from `--feature-gates`
  - kubelet rejects env-file entries like `KEY='value'#suffix` — affected containers may fail to start
  - Windows memory working set metrics now report committed memory — check dashboards, alerts and memory-based autoscaling
  - If the `/etc/subuid` and `/etc/subgid` range for user namespaces reaches 4294967295, it must be reduced for kubelet to start
  - The go-jose update (CVE-2026-116587 and others) makes OIDC issuers with RSA keys larger than 4096 bits fail to authenticate
  - The `cel-go` module path changed to `cel.dev/cel-go`, and scheduler framework interfaces changed
  - The OpenTelemetry update changes HTTP client span names from `HTTP GET` to `GET`
- **Deprecation** — the `endpoint_slice_controller_changes` metric is replaced by `endpoint_slice_controller_changes_total`
- Built with the Go 1.27 line

Release notice: [CHANGELOG-1.38.md](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.38.md)

### Prettier 3.10.3

A code formatter.

- Fixed an extra semicolon after an export declaration marked with `// prettier-ignore`

Release notice: [CHANGELOG.md](https://github.com/prettier/prettier/blob/main/CHANGELOG.md)

### React Router 8.5.5

A React routing library.

- Redirect and navigation targets that begin with three or more slashes, or with a backslash after the first two slashes, are rejected — addresses with extra slashes such as `https:///example.com` are blocked as external navigations
- `<Links crossOrigin>` also applies to stylesheet preload and prefetch links added by client navigations and `<Link prefetch>` — stylesheets are no longer fetched twice
- Fixed effects that depend on `fetcher.data` not running when another update renders first
- Improved handling of invalid sessions in in-memory session storage
- Unstable features (RSC): errors passed to a server `ErrorBoundary` are sanitized in production builds, and the `rsc-action-id` header is ignored on `GET` and `HEAD`

Release notice: [packages/react-router/CHANGELOG.md](https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md)

### Turborepo 2.11.17 · 2.11.16 · 2.11.15

A JS/TS build system.

- Added an interactive task picker to `turbo run`
- Azure workload identity variables are passed through by default
- `--affected` resolves across the full graph before package inference and accounts for every changed lockfile
- Managed runtimes are provisioned when host tools are missing or incompatible
- Many work bounds so the shell parser, path joins and static analysis no longer stall on large inputs

Release notice: None

### Visual Studio Code 1.151.1 · 1.151.0

An editor.

- **1.151.0**
  - Custom agent handoffs and handoff model selection in the agent host
  - An experimental MCP Servers panel for sessions — session-only switches
  - Added the predefined variable `${pathListSeparator}` (alias `${:}`)
  - Proposed extension API `ExtensionContext.withLock`
  - Terminal quick fixes for `npm audit` in npm vulnerability warnings
  - A context menu on the comment glyph in the gutter
  - Fixed inlay hint hover and Cmd+click with GPU acceleration
- **1.151.1**
  - The agent host enforces the sandbox policy on embedded file sources
  - One cherry-picked V8 fix

Release notice: None

### Argo CD v3.6.7 · v3.5.13 · v3.4.19

A Kubernetes deployment tool.

- **Security fixes**
  - Text inserted into the status badge SVG is escaped
  - The extension proxy no longer forwards client-supplied Argo CD headers to backends
  - The Helm post-renderer is refused in the Kustomize Helm wrapper
  - Implicit bare repositories are refused
- Fixed a stack overflow in PodLogs on cyclic `parentRefs`
- Fixed `ARGOCD_GPG_ENABLED=false` skipping only the first source's integrity check

Release notice: None

### Base UI 1.10.0

A UI component library.

- **New components and features (preview)**
  - Added the Listbox and Password Field components
  - Select filtering with `<Select.FilterProvider>`, `<Select.Input>`, `<Select.Clear>` and `<Select.Empty>`
  - Generic value typing for `<Menu.RadioGroup>`
- **Changes**
  - Removed `aria-readonly` from `<Combobox.Chip>`
  - Excluded `transitionStatus` from Toast `add()` options
- **Fixes**
  - Focus stays inside modal popups even when Tab is pressed faster than a frame
  - Fixed events from portaled popups reaching React ancestors twice
  - Fixed a crash importing popup components in Vite apps that use React Server Components
  - Fixed update depth errors and lost keystrokes in a controlled Autocomplete

Release notice: [CHANGELOG.md](https://github.com/mui/base-ui/blob/master/CHANGELOG.md)

### 🔺 Major Bazel 9.4.0

A build tool.

- **New features**
  - Added `--inject_module={module}={path}` — adds a local module as a dependency without editing `MODULE.bazel`
  - Added `--watch_registry` — picks up changes to a local `file://` registry without a server restart
  - Added `module_ctx.root_module` and `module_ctx.defining_module`, and `watch()` takes multiple paths
  - Added `bazel mod show_toolchains` and `show_execution_platforms`
  - `--file_write_strategy=remote` keeps file write action outputs in the remote and disk cache only
  - `git_repository` supports repositories using the SHA-256 object format
  - Windows tests no longer need Bash unless coverage is collected
- **Behavior change** — `--run_under=` (empty) now resets to the default behavior (Incompatible)
- **Security fixes**
  - Fixed `Proxy-Authorization` headers being sent to HTTPS origin servers when downloading through an authenticated proxy
  - Credential helper failures now abort downloads instead of continuing without authentication
  - External repository downloads, writes and patching are hardened against symlink path traversal
- Bundled JDK updated to 25.0.5.1, and fixed the server keeping its command lock after its client was killed

Release notice: [CHANGELOG.md](https://github.com/bazelbuild/bazel/blob/9.4.0/CHANGELOG.md)

### Dragonfly v2.5.5

A P2P file distribution and image acceleration tool.

- Added `ListPeers` to the scheduler, with pagination for `ListPeers` and `ListHosts`
- Added `StatImageManifest` and `AnnounceImageManifest` to the scheduler
- The scheduler finds the task on the seed peer when it has no available peer
- The Redis TLS config is applied to the manager cache and job queue

Release notice: None

### ollama v0.40.25 · v0.40.24 · v0.40.23

A tool for running open models locally.

- **Model support**
  - Added GLM 5.3 and 5.3 Flash, Nemotron 3.5 Decision 8B, NemoChonk (Mistral 5), Cloudflare Clef 2 and muse-glimmer-1.5
  - Support for MolmoWeb2 browser actions
- **API compatibility**
  - The OpenAI Responses API accepts the `json_object` text format and keeps numeric constraints in tool schemas
  - The Anthropic compatible API honors effort with thinking enabled and reports `max_tokens` on length-limited tool turns
  - Tool calls are preserved alongside parsed text
- Sign-in no longer opens a browser on headless Linux
- Message text that spells a control token is tokenized as plain text

Release notice: None

### Rolldown 1.5.1

A JS/TS bundler.

- **New features**
  - Deferred evaluation of `import defer` is kept under `inlineChunks`, and the dynamic import vars plugin supports `import.defer()`
  - Added a `phase` option to the import glob plugin
  - JSON modules no longer get named exports
  - The persistent cache key includes a hash of the native binary
- **Fixes**
  - Many fixes for reading values, panics and `import()` resolution when CommonJS modules are re-exported with `export *`
  - Execution order is kept when code splitting merges the runtime into another chunk
  - `\b`, `\w` and `\d` in JS regexes follow JS ASCII semantics

Release notice: [CHANGELOG.md](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Spring AI 2.1.1 · 2.0.4

A Spring AI framework.

- **Security fixes**
  - Added MCP session limits and a default idle timeout
  - Request body size is limited in WebMVC MCP server transports
  - Filter values are escaped in `RedisVectorStore` text search, and commas are rejected in Azure `search.in` values
  - Sibling cycles are detected in PDF outlines
- `OracleVectorStore` metadata serialization is now thread-safe
- (2.1.1) Added guardrails to the Bedrock Converse chat model, upgraded to Spring Boot 4.2.1 and MCP Java SDK 2.2.1, and changed the default OpenAI models

Release notice: None

### 🔺 Major Storybook 11.0.7 · 11.0.6 · 10.6.11 · 9.1.22 · 8.6.20

A UI component workshop.

- **11.0.6**
  - docgen builds the TypeScript program from the stories and the preview by default — dev server memory 4.4GB→1.5GB in a monorepo
  - Removed MCP Apps support from Addon MCP
  - `init` writes `main.mjs` instead of `main.js` for JavaScript projects
  - The Vite builder allows the `--host` hostname in `allowedHosts`
  - Lit is the default code snippet format for Web Components
- **11.0.7**
  - Removed story globals and props from the Addon Vitest test run tool
  - docgen documents direct props, inherited interfaces and generic type parameters
- **11.0.7 · 10.6.11 · 9.1.22 · 8.6.20** — Setup, upgrades and start-up are recorded in `storybook.lock`

Release notice: [CHANGELOG.md](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Vue Router 5.7.6 · 5.7.5 · 5.7.4 · 5.7.3 · 5.7.2

A Vue.js routing library.

- **5.7.2 experimental router breaking changes**
  - Removed the `linkActiveClass` and `linkExactActiveClass` options — replaced by `linkClass`, which receives the link's active state and props and returns the class
  - The query parser treats `?q` and `?q=` the same, as an empty string
  - The `bool` param parser only accepts `true` and `false`
- **New features**
  - Exposed `definePage` primitives and query helpers
  - Added `getLinkState`, `$router` and `$route` to the experimental router
  - Added the `parsersFrom` option and `generateResolverModule` to unplugin
- **Fixes**
  - Fixed scroll restoration defaults, hash decoding and history base in the experimental router
  - Optional path params can be omitted on `push`, and absolute locations require params
  - The typed router supports the TypeScript 7 AST

Release notice: [packages/router/CHANGELOG.md](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)

## Wrapping Up

Kubernetes 1.38 says the `DRADeviceTaints` and `DRADeviceTaintRules` gates are planned for removal in v1.41. The planned removal of kubelet's `cgroupDriver` fallback moved to 1.39.
