---
layout: post
title: Weekly Package Releases — 2026-11-14
date: 2026-11-14
published: 2026-11-14
updated: 2026-12-13
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/14/thumbnail.en.png'
github: ''
---

## ✍️ TL;DR

Node.js shipped security releases on all three LTS lines (26, 24, 22) fixing several High-severity HTTP/2 and TLS CVEs, and Grafana (6 CVEs), Gradle (3 advisories, one rated Critical) and Podman (3 CVEs) also shipped security fixes. Rust 1.100.0 stabilizes the never type (`!`) and the custom allocator API, and Kyverno 1.20.0 removes the legacy `kyverno.io` policy engine.

## This Week at a Glance

The period is 2026-11-07 to 2026-11-14 (KST). Of the 87 tracked packages, we confirmed changes in 35.

| Package | Version | Release notice | Changes |
|---|---|---|---|
| Node.js | v26.13.1 · v24.22.3 · v22.23.5 (all LTS) | [Yes](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md) | HTTP/2 and TLS security fixes (many CVEs, including High) |
| astro | 7.4.12 (5 patches) | [Yes](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md) | Stricter `security.allowedDomains` header validation, lower build memory |
| Zed | v1.28.1 · v1.28.0 | None | Agent compaction billing fix, branch search in worktree picker |
| pnpm | v12.21.0 · v12.20.0 · v12.19.0 · v11.28.12 | None | Many peer resolution fixes, rejects unsafe `PNPM_HOME` |
| 🔺 Major Electron | v45.3.2 (3 patches) · v44.11.3 (4 patches) · v43.8.10 (3 patches) | None | Blocks revoked eMudhra intermediates, flushes cookies before quit |
| Oxfmt | v0.78.0 | None | Less output fixes, TS in Astro formatted as TSX |
| Oxlint | v1.93.0 | None | `--fix` removes unused `oxlint-disable` directives |
| 🔺 Major TinyBase | v10.1.0 | [Yes](https://github.com/tinyplex/tinybase/blob/main/site/guides/20_releases.md) | WsServer client authorization, less sync data |
| Next.js | v16.4.6 | None | Automatic route handler compression, Turbopack GC fixes |
| 🔺 Major Nx | 24.0.6 · 23.3.2 | None | Private temp/cache directories, task output loss fix |
| FastAPI | 0.162.7 (7 patches) | [Yes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md) | Drops Python 3.10 (breaking), dependency cleanup on cancellation |
| Grafana | 13.3.1 · 13.2.6 · 13.1.10 · 13.0.13 | [Yes](https://github.com/grafana/grafana/blob/main/CHANGELOG.md) | 6 CVE security fixes |
| Homebrew | 7.0.13 | None | Adds `uninstall` dry-run option |
| Vite | v8.3.8 (2 patches) · v8.2.6 · v8.1.7 · v7.3.8 · v6.4.6 | [Yes](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md) | Virtual module id escaping, CSS and Windows fixes |
| Angular | 22.2.6 | [Yes](https://github.com/angular/angular/blob/main/CHANGELOG.md) | Memory leak, hydration, forms and router fixes |
| ESLint | v10.15.0 | [Yes](https://github.com/eslint/eslint/blob/main/CHANGELOG.md) | Wider rule coverage, avoids `minimatch` CVE |
| Hono | v4.13.18 (2 patches) | None | JSX attribute escaping, cookie prefix check fix |
| Kyverno | v1.20.0 | None | Legacy policy engine removed, OCI CLI commands |
| Prettier | 3.10.0 · 3.10.1 | [Yes](https://github.com/prettier/prettier/blob/main/website/blog/2026-11-11-3.10.0.md) | Official `@prettier/plugin-yuku`, new Flow syntax |
| Rspack | v2.3.2 | None | Prunes dynamic imports from unused exports, lower memory |
| Turborepo | v2.11.11 | None | Task hash and log in `turbo query`, honors `NO_PROXY` |
| Visual Studio Code | 1.146.0 · 1.145.3 | None | MCP and workspace trust hardening, `/automate` skill |
| Biome | v2.6.7 | [Yes](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md) | Many new nursery rules, plugin `semantic()` removed |
| Dragonfly | v2.5.4 | None | HttpOnly manager JWT cookie, stricter preheat validation |
| Go | go1.27.4 · go1.26.11 | None | Stricter cgo/linker flag validation, HTTP/1 server crash fix |
| Gradle | 9.9.1 · 8.14.7 | [Yes](https://github.com/gradle/gradle/blob/v9.9.1/platforms/documentation/docs/src/docs/release/notes.md) | 3 security advisories (including Critical 9.3) |
| Jotai | v3.0.2 | None | Unmount on dependency removal, `freezeAtom` circular refs |
| ollama | v0.40.16 | None | Claude Code launch fix, CUDA 13.5 on Windows ARM64 |
| Podman | v6.2.0 · v5.8.10 | [Yes](https://github.com/podman-container-tools/podman/blob/v6.2.0/RELEASE_NOTES.md) | 3 CVEs, `push --platform`, WSL systemd |
| React Native Skia | v3.10.1 · v3.10.0 · v3.9.2 | None | Skia m158, `drawShapes`, render thread fixes |
| Rolldown | v1.3.2 (2 patches) · v1.2.19 · v1.1.8 · v1.0.5 | [Yes](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md) | Error stub escaping, CJS `__dirname` |
| Rust | 1.100.0 | [Yes](https://github.com/rust-lang/rust/blob/1.100.0/RELEASES.md) | Never type and custom allocators stabilized |
| Storybook | v10.6.7 | [Yes](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md) | init supports prerelease community frameworks |
| Terraform | v1.17.2 | [Yes](https://github.com/hashicorp/terraform/blob/v1.17.2/CHANGELOG.md) | `destroy=false` cycle fix |
| Vue Router | 5.5.1 · 5.5.0 · 4.6.5 | [Yes](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md) | Scroll positions in sessionStorage, experimental API breaking |

## Changes by Package

### Node.js v26.13.1 · v24.22.3 · v22.23.5

A JavaScript runtime.

- **High-severity security fixes**
  - HTTP/2 streams leaking headers and buffers on removal or not detecting streams abandoned by nghttp2
  - Nested HTTP parser execution from empty writes
  - TLS resumption or renegotiation changing SNI and resumption being allowed for mTLS
  - A remotely reachable TLS server crash (26 and 24 lines)
- **Medium and Low security fixes**
  - An ALTSVC buffer overflow
  - Proxy credentials appearing in invalid proxy URL errors
  - Recursive `fs.watch` leaking denied descendants under the permission model
- v26.13.1 is labeled as the 'Lithium' LTS line

Release notice: [CHANGELOG_V26](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md)

### astro 7.4.12

A JavaScript web framework.

- **7.4.12** — reduces content collection memory use during builds
- **7.4.11**
  - `security.allowedDomains` validates `X-Forwarded-Proto`, `X-Forwarded-Host` and `X-Forwarded-Port` together against each entry instead of separately — forwarded header values may no longer apply unless the entry lists the port and protocol
  - Fixes accepting non-HTTP(S) protocol values such as `ftp` or `ws`
  - Fixes `astro build` deleting the Vite `build.license` file
  - Returns 400 instead of 500 for malformed percent-encoded paths
- **7.4.9** — fixes bundled scripts being blocked under `strictDynamic` CSP

Release notice: [CHANGELOG](https://github.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md)

### Zed v1.28.1 · v1.28.0

A fast code editor written in Rust.

- Fixed agent conversation compaction being billed as uncached input tokens
- ACP v2 supports background work
- The worktree picker also searches by branch name
- Submenus and popovers open on the side that has room
- Fixed Windows SSH remotes with Nushell as the default shell
- Fixed a Vim visual-block hang
- Fixed duplicated document color inlays

Release notice: None

### pnpm v12.21.0 · v12.20.0 · v12.19.0 · v11.28.12

A Node.js package manager.

- **Peer dependency resolution fixes**
  - Required peer pins drifting across repeat installs
  - Peer providers being lost in dependency cycles and diamond structures
  - Duplicate identically resolved peers
- Unsafe `PNPM_HOME` values are rejected
- Setup supports PowerShell as the shell on Linux and macOS
- More features for the `pnpr` registry server (token lifetimes, audit records and more)

Release notice: None

### 🔺 Major Electron v45.3.2 · v44.11.3 · v43.8.10

A platform for building desktop apps with web technologies.

- **All three lines**
  - Block the revoked eMudhra RSA intermediate certificates
  - Limit webRequest redirects across loader restarts to avoid crashes
- **45.x**
  - Flushes cookie stores to disk before quitting
  - Supports `chrome.storage.managed` in extensions
  - Rejects `net.fetch` when the upload body stream errors
- **44.x** — adds `Menu.setHighlightColors()` for Windows

Release notice: None

### Oxfmt v0.78.0

A JS/TS formatter written in Rust.

- TypeScript inside Astro files is formatted as TSX
- Less `~` escapes and `%` selectors print correctly
- Multiline JSDoc default values (`*` prefixes) and line terminators are handled
- Whitespace-only TOML documents and empty GraphQL documents are handled
- Less and Astro formatting output may change

Release notice: None

### Oxlint v1.93.0

A JS/TS linter written in Rust.

- `--fix` now removes unused `oxlint-disable` directives
- `react/exhaustive-deps` suggests removing unnecessary dependencies
- `promise/prefer-catch` gained a suggested fix
- Fixed false positives and panics in several rules such as `unicorn/no-useless-undefined` and `eslint/no-lone-blocks`

Release notice: None

### 🔺 Major TinyBase v10.1.0

A reactive data store for local-first apps.

- `createWsServer` accepts `authorize`, `canWriteCell` and `canWriteValue` functions, so the server decides which clients may use a path and what they may write
- Synchronization sends much less data
- Many reliability fixes, such as convergence after reconnecting and loading while saving
- `persister-postgres` requires Postgres.js v4 or later, and `schematizer-effect` requires Effect v4 or later — those libraries have API changes of their own (such as the removal of `sql.array()` and the new argument shape of `Schema.Union`)

Release notice: [Releases guide](https://github.com/tinyplex/tinybase/blob/main/site/guides/20_releases.md)

### Next.js v16.4.6

A server-rendering React framework.

- Route handler responses that are not already compressed are now compressed automatically
- Turbopack GC fixes
- The Tailwind version in `create-next-app` is pinned to 4.3.3

Release notice: None

### 🔺 Major Nx 24.0.6 · 23.3.2

A monorepo build system.

- Temp installs, caches and data directories are now private to the current user
- run-commands output written right before a command exits is no longer lost (23.3.2 also flushes task output before exit)
- package.json script bodies are hashed when targets set their own inputs — hashing changed, so the cache may be invalidated on the first run
- `bun` and `bun:` imports are treated as builtin modules
- `build-storybook` rebuilds when stories or Storybook config change

Release notice: None

### FastAPI 0.162.7

A Python web framework.

- **0.162.7 · 0.162.5** — fix cleanup code of sync and async `yield` dependencies not running properly when a request is cancelled
- **0.162.6** — drops support for Python 3.10 (a breaking change)
- **0.162.4** — requires AnyIO 4.1.0 or newer at runtime
- **0.162.3** — adds Python 3.15 support

Release notice: [release-notes](https://github.com/fastapi/fastapi/blob/master/docs/en/docs/release-notes.md)

### Grafana 13.3.1 · 13.2.6 · 13.1.10 · 13.0.13

A metrics dashboard.

- **Security fixes (all four lines)** — CVE-2026-102589, CVE-2026-107509, CVE-2026-110992, CVE-2026-111024, CVE-2026-13721 and CVE-2026-14242
- **13.3.1**
  - 2026 time zone updates
  - Allows same-host URL changes for Provisioning repositories

Release notice: [CHANGELOG](https://github.com/grafana/grafana/blob/main/CHANGELOG.md)

### Homebrew 7.0.13

A macOS package manager.

- `brew uninstall` gains a dry-run option that previews unlink and autoremove targets before removing anything
- Outdated reports skip disabled packages
- `bundle` honors tap-qualified formulae and casks
- Invalid alias receipts are handled

Release notice: None

### Vite v8.3.8 · v8.2.6 · v8.1.7 · v7.3.8 · v6.4.6

A frontend build tool.

- **v8.3.8**
  - Rejects CSS entrypoints when `build.cssCodeSplit: false`
  - Emits assets referenced by inline workers in bundled dev mode
  - Imports sass once instead of per file for speed
- **8.x lines** — pick up the Rolldown patches released on November 9
- **v7.3.8 · v6.4.6** — escape ids when resolving virtual modules

Release notice: [CHANGELOG](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

### Angular 22.2.6

A JavaScript framework.

- Fixed a memory leak in the animations renderer
- Fixed closure and reference retention leaks in core
- Hardened map access during hydration and listener cleanup after event replay
- Forms flush debounced values when a field is touched
- Forms prevent duplicate `valueChanges`
- The router no longer reloads the page when restoring the URL with the Navigation API
- Empty arrays are omitted from `HttpParams`
- Improved tree-shaking around `httpResource`

Release notice: [CHANGELOG](https://github.com/angular/angular/blob/main/CHANGELOG.md)

### ESLint v10.15.0

A JavaScript code analysis tool.

- `func-names` now checks `__proto__` and assignment targets
- `accessor-pairs`, `no-invalid-this` and `no-shadow` recognize more syntax
- The `no-useless-rename` and `no-unneeded-ternary` autofixes now preserve type modifiers and necessary parentheses
- Requires `minimatch@11.0.1` or higher to avoid CVE-2026-118764
- Rule coverage is wider, so new warnings may appear

Release notice: [CHANGELOG](https://github.com/eslint/eslint/blob/main/CHANGELOG.md)

### Hono v4.13.18

A web framework for the edge.

- JSX now escapes element and object attribute values
- JSX no longer renders ref objects as attributes
- ErrorBoundary adds the CSP nonce to every script it generates
- Cookie `__Secure-` and `__Host-` prefixes are matched case-insensitively
- Non-ASCII header values in AWS Lambda API Gateway v2 events are sanitized
- ETag, Server-Timing and Accept handling fixes

Release notice: None

### Kyverno v1.20.0

A Kubernetes policy engine.

- Deletes the legacy `kyverno.io` policy engine and Go API — if you use legacy ClusterPolicy or Policy resources, read the official migration guidance before upgrading
- Removes legacy policy execution from the admission, background and reports controllers
- The CLI gains `kyverno oci inspect`, `resolve` and `validate` plus output file options for `apply`
- MutatingPolicy supports JSON document mutation
- jmesPath projections in globalContext are deprecated and a CEL expression field was added

Release notice: None

### Prettier 3.10.0 · 3.10.1

A code formatter.

- New official plugin `@prettier/plugin-yuku`, built on the Zig-based Yuku toolchain
- Support for new Flow syntax and the Structs, Import Sync and Deferred re-exports proposals
- Fixed unstable comment placement
- Fixed missing parentheses around `TSInstantiationExpression`
- Fixed stack overflows on long binary expressions
- Improved performance on comment-heavy files
- **3.10.1** — fixes an error on empty GraphQL selection sets that contain only comments
- Formatting output may shift slightly

Release notice: [3.10.0 release post](https://github.com/prettier/prettier/blob/main/website/blog/2026-11-11-3.10.0.md)

### Rspack v2.3.2

A web bundler written in Rust.

- Tree-shaking now prunes dynamic imports inside unused exports
- Tree-shaking skips side-effect-free `export *` passthrough modules
- Lower source map memory during asset generation and hashing
- The previous compilation's assets are freed during a rebuild
- Circular tsconfig `extends` is reported instead of crashing
- Fixed UTF-8 BOM tsconfig files, HMR async groups and CSS counter style scoping

Release notice: None

### Turborepo v2.11.11

A JS/TS build system.

- `turbo query` exposes a task's hash and log file
- Example downloads honor `NO_PROXY`
- Input hashing no longer follows symlinks out of the repository
- Strict environment mode preserves `TMPDIR`
- Creating `turbo.lock` is about 10x faster
- Fixed exit code propagation from `turbo gen`
- Fixed task exclusions in dependencies

Release notice: None

### Visual Studio Code 1.146.0 · 1.145.3

A code editor.

- **1.146.0 (monthly release)**
  - Built-in `/automate` skill
  - Chat pinning state shared across windows
  - `markdownImages.allowedOrigins` editor option
- **1.145.3 (hardening patch)**
  - Validates MCP install link inputs and SSE endpoints
  - Blocks `__proto__` segments in dotted-key expansion
  - Fixes injection through the notebook font size
  - Requires trust for network workspaces — opening a workspace on a network path may now show a trust prompt

Release notice: None

### Biome v2.6.7

A frontend toolchain (formatter and linter).

- More than 20 nursery rules added, including `noInvalidFetchOptions`, `useGlobalRegexInMatchAll`, `noDisabledAttribute` and `useConsistentBooleanName`
- JavaScript plugins gain a `grit()` query that selects nodes with a GritQL pattern
- The `semantic()` query function was removed — switch to `ast(..., { semantic: true })`
- Fixed Markdown formatting of block quotes, tables and task lists
- Fixed false positives in several rules
- Biome now reports an error instead of silently skipping configured plugins that are unavailable

Release notice: [CHANGELOG](https://github.com/biomejs/biome/blob/main/packages/@biomejs/biome/CHANGELOG.md)

### Dragonfly v2.5.4

A P2P file distribution and image acceleration tool.

- The manager JWT auth cookie is now HttpOnly
- Hardened OCI manifest URL parsing and preheat request handling
- Registry authorization is refreshed per preheat request
- Improved multi-platform image preheat deduplication
- Redis credentials are encoded in URL userinfo

Release notice: None

### Go go1.27.4 · go1.26.11

A programming language.

- **go1.27.4**
  - Greatly tightens cgo flag validation in `cmd/go` and the linker — builds that pass unusual linker flags through cgo may now be rejected
  - Blocks flags such as `--sysroot` and `-target`
  - Disallows local pkg-config `.pc` paths
  - Validates `.syso` and linker input files
  - Fixes an HTTP/1 server crash caused by a `MaxBytesReader` header race

Release notice: None

### Gradle 9.9.1 · 8.14.7

A Java build tool.

- **Three security advisories fixed (both lines)**
  - Version catalog values running as code in generated accessors (Critical 9.3)
  - The Gradle client trusting the content of the daemon registry (High 8.6)
  - The daemon client trusting stale registry entries, which allowed port squatting (High 7.0)
- **9.9.1** — fixes a wrong deprecation warning that still appeared with KGP 2.4.21

Release notice: [9.9.1 release notes](https://github.com/gradle/gradle/blob/v9.9.1/platforms/documentation/docs/src/docs/release/notes.md)

### Jotai v3.0.2

A React state management library.

- The last dependency of an atom is now unmounted when it is removed
- `freezeAtom` handles circular references and typed arrays

Release notice: None

### ollama v0.40.16

A tool for running open models locally.

- Fixed Claude Code routing in `launch` and retired model errors
- CUDA 13.5 added for Windows ARM64
- The MLX runner improved ripple preview and memory efficiency for some models
- The OpenAI-compatible `/v1/models` returns an empty array when no models are installed
- The truncation option is forwarded in responses requests

Release notice: None

### Podman v6.2.0 · v5.8.10

A container engine.

- **Three CVEs fixed (both lines)**
  - Untrusted image labels could trick `podman auto-update` into restarting the wrong systemd units (CVE-2026-121885)
  - Malicious images could bypass digest and signature validation (CVE-2026-111361)
  - A malicious container could bypass the socket deny rule in the default seccomp profile (CVE-2026-123876)
- **v6.2.0**
  - Adds `podman push --platform`
  - Adds `--validate`, `--label` and `--multiple-pods` for `kube play`
  - Adds the Quadlet `Umask` key
  - Adds native systemd support for WSL
- Building now requires Go 1.26 or higher
- WSL requires 2.5.1 or later
- Annotation-based seccomp configuration in `kube play` is deprecated and will be removed in Podman 7.0

Release notice: [RELEASE_NOTES](https://github.com/podman-container-tools/podman/blob/v6.2.0/RELEASE_NOTES.md)

### React Native Skia v3.10.1 · v3.10.0 · v3.9.2

A 2D graphics library for React Native.

- Skia updated to m158
- `SkShapeBlob` and `canvas.drawShapes` added
- Fixed a render thread race condition and frame pacing
- Fixed Android display density tracking and TextureView buffer handling
- Fixed keeping the frame of a disposed canvas still on screen
- Reduced copies and allocations during recorder replay

Release notice: None

### Rolldown v1.3.2 · v1.2.19 · v1.1.8 · v1.0.5

A JS/TS bundler written in Rust.

- **All maintenance lines (November 9)** — escape module names in the error stubs generated by the Vite resolve plugin
- **v1.3.2**
  - Provides `__dirname` and `__filename` to CommonJS modules in Node ESM output
  - Adds a magic-string `hires` option
  - Fails the build instead of hanging when a module task panics
- **v1.3.1** — fixes bundle-output bugs such as sticky regex matching and keeping side effects when a constant is inlined

Release notice: [CHANGELOG](https://github.com/rolldown/rolldown/blob/main/CHANGELOG.md)

### Rust 1.100.0

A programming language.

- The never type (`!`) is stabilized
- `Infallible` is now a type alias for `!`
- The never type fallback changed to `!` on all editions
- The custom allocator API, including `std::alloc::Allocator`, `Box::new_in` and `Vec::new_in`, is stabilized
- `bool::toggle`, `Box::map` and `Arc::map`, and `core::mem::DropGuard` are stabilized
- `extern "custom"` and `-Cprofile-sample-use` are stabilized
- `wasm32-wasip3` is now Tier 2
- More precise closure capture in `if let` may cause new errors
- `box` patterns are no longer syntactically allowed

Release notice: [RELEASES.md](https://github.com/rust-lang/rust/blob/1.100.0/RELEASES.md)

### Storybook v10.6.7

A UI component development tool.

- `init` supports prerelease versions of community frameworks
- MCP publishes the composition schema a hosted Storybook actually serves

Release notice: [CHANGELOG](https://github.com/storybookjs/storybook/blob/next/CHANGELOG.md)

### Terraform v1.17.2

An Infrastructure as Code tool.

- Improved performance and allocations when generating configuration from large HCP Terraform queries
- Fixed a cycle caused by providers referencing a managed resource with `destroy=false`
- Fixed repeated unavailable-provider schema warnings in `init` logs

Release notice: [CHANGELOG](https://github.com/hashicorp/terraform/blob/v1.17.2/CHANGELOG.md)

### Vue Router 5.5.1 · 5.5.0 · 4.6.5

A routing library for Vue.js.

- **5.5.0**
  - Stores scroll positions in sessionStorage instead of `history.state` (falling back to memory on failure)
  - Scroll restoration triggers are configurable
  - Prevents exponential backtracking on `.*` repeatable params
  - The unplugin's `definePage` works with webpack and rspack
  - `defineProps()` gets route param types when `props: true`
- **5.5.1 (breaking for `vue-router/experimental` users)**
  - Matchers return `null` instead of throwing on a miss
  - `MatchMiss` no longer extends `Error`
  - Custom matchers and any code that checks `instanceof Error` or `error.name` need updating

Release notice: [CHANGELOG](https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md)
