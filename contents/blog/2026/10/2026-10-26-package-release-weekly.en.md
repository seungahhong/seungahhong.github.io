---
layout: post
title: Weekly Package Releases — 2026-10-26
date: 2026-10-26
published: 2026-10-26
updated: 2026-12-13
category: Weekly Releases
tags: []
comments: true
thumbnail: './assets/26/thumbnail.en.png'
github: ''
---

## ✍️ One-line summary

Patches that stop trusting the compromised eMudhra intermediate certificate landed across many tools at once — Electron, Deno, Bazel, Crossplane, Terraform, Argo CD and Turborepo — while Node.js (9 CVEs) and Kyverno (24 security advisories) shipped security releases. Electron 45 and Nx 24 are major releases, and a Bazel 9.x line showed up, so check for breaking changes (changes that require edits to existing code) before upgrading.

## This week at a glance

The period is 2026-10-19 to 2026-10-26 (KST). Of the 87 tracked packages, 35 had a new stable release.

| Package | Version | Release notes | Changes |
|---|---|---|---|
| Node.js | v26.12.1 · v24.22.1 · v22.23.4 | [Yes](https://github.com/nodejs/node/releases/tag/v26.12.1) | Security release fixing 9 CVEs |
| astro | 7.4.2 | [Yes](https://github.com/withastro/astro/releases/tag/astro%407.4.2) | Minimum Node.js 22.23.4, faster content sync |
| Zed | v1.25.3 (3 patches) · v1.24.4 | [Yes](https://github.com/zed-industries/zed/releases/tag/v1.25.3) | Smaller binaries, env-variable exposure fix |
| pnpm | v12.15.0 · v11.28.8 · v10.34.9 | [Yes](https://github.com/pnpm/pnpm/releases/tag/v12.15.0) | `include` setting, stricter registry metadata checks |
| 🔺 Electron | v45.0.0 · v44.9.3 · v43.8.3 · v42.11.18 | [Yes](https://github.com/electron/electron/releases/tag/v45.0.0) | Major: 32-bit removed, sync `safeStorage` methods deprecated |
| Oxfmt | v0.74.0 | [Yes](https://github.com/oxc-project/oxc/releases/tag/oxfmt_v0.74.0) | Formatter bug fixes, JSON errors rejected |
| Oxlint | v1.89.0 | [Yes](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.89.0) | Many rules promoted to recommended |
| Next.js | v16.4.3 | [Yes](https://github.com/vercel/next.js/releases/tag/v16.4.3) | Backported bug fixes |
| 🔺 Nx | 24.0.0 · 24.0.1 · 23.3.1 | [Yes](https://github.com/nrwl/nx/releases/tag/24.0.0) | Major: deprecated features removed, project naming change |
| Deno | v2.9.8 | [Yes](https://github.com/denoland/deno/releases/tag/v2.9.8) | eMudhra CA distrusted, permission check fix |
| FastAPI | 0.162.0 (10 releases) | [Yes](https://github.com/fastapi/fastapi/releases/tag/0.162.0) | Form/parameter model extensions, 2 breaking changes |
| Grafana Tempo | v3.1.1 · v3.0.5 · v2.10.10 (2 patches) | [Yes](https://github.com/grafana/tempo/releases/tag/v3.1.1) | CVEs resolved via Go updates |
| Homebrew | 7.0.11 (2 patches) | [Yes](https://github.com/Homebrew/brew/releases/tag/7.0.11) | Stricter package provenance and checksum checks |
| Vite | v8.3.5 | [Yes](https://github.com/vitejs/vite/releases/tag/v8.3.5) | Bundled dev mode and CSS `url()` bug fixes |
| Falco | 0.45.1 | [Yes](https://github.com/falcosecurity/falco/releases/tag/0.45.1) | Old-kernel install and metrics crash fixes |
| Hono | v4.13.14 | [Yes](https://github.com/honojs/hono/releases/tag/v4.13.14) | `serve-static` and path-parameter behavior fixes |
| Kyverno | v1.19.2 | [Yes](https://github.com/kyverno/kyverno/releases/tag/v1.19.2) | 24 security advisories fixed |
| OpenSearch | 3.9.0 · 2.19.7 | [Yes](https://github.com/opensearch-project/OpenSearch/releases/tag/3.9.0) | New APIs, 2 CVEs fixed |
| Turborepo | v2.11.10 | [Yes](https://github.com/vercel/turborepo/releases/tag/v2.11.10) | Windows hang fix, eMudhra CA distrusted |
| Argo CD | v3.5.6 · v3.4.12 · v3.3.18 (2 patches) | [Yes](https://github.com/argoproj/argo-cd/releases/tag/v3.5.6) | SOCKS5 SSH fetch fix, CA security fix |
| 🔺 Bazel | 9.3.1 · 8.8.2 · 7.7.2 | [Yes](https://github.com/bazelbuild/bazel/releases/tag/9.3.1) | Revoked root CAs removed |
| Biome | v2.6.3 | [Yes](https://github.com/biomejs/biome/releases/tag/%40biomejs%2Fbiome%402.6.3) | Many nursery rules added, summary output moved to stderr |
| celld | v0.6.3 | [Yes](https://github.com/denoland/celld/releases/tag/v0.6.3) | rustls security fix, cells with lost ownership records refused |
| Consul | v2.1.0 | [Yes](https://github.com/hashicorp/consul/releases/tag/v2.1.0) | Includes breaking changes such as the nftables switch |
| Crossplane | v2.4.3 · v2.3.7 · v2.2.7 · v1.20.14 | [Yes](https://github.com/crossplane/crossplane/releases/tag/v2.4.3) | Go 1.26.10, eMudhra root removed |
| Gradle | 9.8.2 | [Yes](https://github.com/gradle/gradle/releases/tag/v9.8.2) | Java 27 support and more |
| ollama | v0.40.11 (4 patches) | [Yes](https://github.com/ollama/ollama/releases/tag/v0.40.11) | Speech generation, new models |
| React Native Skia | v3.8.0 · v3.7.4 (5 patches) · v2.15.2 | [Yes](https://github.com/wcandillon/react-native-skia/releases/tag/v3.8.0) | `SkiaPictureView` removed |
| Rolldown | v1.2.15 | [Yes](https://github.com/rolldown/rolldown/releases/tag/v1.2.15) | `isBundled` option, output comment format changed |
| Rstest | v0.12.4 | [Yes](https://github.com/web-infra-dev/rstest/releases/tag/v0.12.4) | Screenshot tests in browser mode |
| Spring AI | v2.0.2 | [Yes](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.2) | Observability and MCP improvements, bug fixes |
| Spring Modulith | 2.1.2 · 2.0.9 · 1.4.14 | [Yes](https://github.com/spring-projects/spring-modulith/releases/tag/2.1.2) | Event publication and test bug fixes |
| Spring Vault | 4.1.1 | [Yes](https://github.com/spring-projects/spring-vault/releases/tag/4.1.1) | `RestClientAdapter` POST body loss fixed |
| Storybook | v10.6.4 (2 patches) | [Yes](https://github.com/storybookjs/storybook/releases/tag/v10.6.4) | Vitest 5 support, Jest loader fix |
| Terraform | v1.17.0 · v1.16.7 | [Yes](https://github.com/hashicorp/terraform/releases/tag/v1.17.0) | Variables in provider requirements, Policy GA |

## Changes by package

### Node.js v26.12.1 · v24.22.1 · v22.23.4

The runtime that executes JavaScript on servers.

- **v26.12.1 (Current) · v24.22.1 (LTS)** — security releases fixing 9 CVEs
- **High**
  - TLS rejects non-canonical IP address forms, and an IP normalization regression is fixed
  - Null bytes validated in DNS resolve input
  - Brotli-related fixes
- **Medium**
  - HTTP agent data guard
  - Cache randomization reset between snapshots
- **Low**
  - zlib ZIP header cache
  - fs permission wildcards
  - `realpathSync` permission check
- Root certificates moved to NSS 3.131.1 and c-ares to 1.34.9
- TLS now rejects certificate chains containing blocked public keys
- **v22.23.4 (maintenance line)** — received the same set of security fixes

Release notes: [v26.12.1](https://github.com/nodejs/node/releases/tag/v26.12.1) · [v24.22.1](https://github.com/nodejs/node/releases/tag/v24.22.1) · [v22.23.4](https://github.com/nodejs/node/releases/tag/v22.23.4)

### astro 7.4.2

A JavaScript web framework.

- Minimum supported Node.js raised to 22.23.4
- Much faster content sync with `experimental.collectionStorage: "chunked"` — from 60 seconds to under 1 second for about 44,000 entries
- Fixed a node-fetch error with the Cloudflare adapter and `astro dev`
- Fixed a stale lock file that stopped unrelated processes
- Fixed i18n types for `defaultLocale`, `fallback` and `domains`
- Fixed a `server:defer` island error
- Fixed invalid JS generated from env values containing `$`

Release notes: [astro@7.4.2](https://github.com/withastro/astro/releases/tag/astro%407.4.2)

### Zed v1.25.3 · v1.24.4

A fast code editor written in Rust.

- **v1.25.2**
  - Binaries shrank by about 33% on macOS, 28% on Windows and 7% on Linux
  - Adds GPT-6 Astra, Claude Fable 5.1 and Claude Opus 5.5 models on Amazon Bedrock
  - Adds external agent (ACP) session notifications and context compaction
  - Adds double-click editing of inlay hints
  - Faster SSH connections
- **Security fix** — environment variables and secrets passed to external agents and MCP servers on remote projects no longer show up in the local process list
- **v1.25.3** — only dependency updates responding to software-ecosystem vulnerabilities
- **v1.24.4** — fixes OpenCode models failing to load because of a missing `npm` field

Release notes: [v1.25.3](https://github.com/zed-industries/zed/releases/tag/v1.25.3) · [v1.24.4](https://github.com/zed-industries/zed/releases/tag/v1.24.4)

### pnpm v12.15.0 · v11.28.8 · v10.34.9

A Node.js package manager.

- **v12.15.0**
  - Adds an `include` field to split configuration across files
  - Adds `lockfile.integrityTarget: tar` with tar registry support
  - Adds zstd response handling
  - Adds `SOURCE_DATE_EPOCH` support for `deploy` and `install`
  - Rejects registry metadata for a different package name
  - Faster workspace installs and macOS linking
- **v11.28.8** — bundles Node.js 26.12.1 in the standalone build (the earlier 26.0.0 still trusted an intermediate CA that Node.js had decided to distrust)
- **v11.28.7** — applies `trustPolicy` and adds `maxTarballUnpackedSize` (default 4 GiB)
- **v10.34.9** — records the pinned pnpm version from `packageManager` in a new `pnpm-lock.yaml` so later `--frozen-lockfile` installs succeed

Release notes: [v12.15.0](https://github.com/pnpm/pnpm/releases/tag/v12.15.0) · [v11.28.8](https://github.com/pnpm/pnpm/releases/tag/v11.28.8) · [v10.34.9](https://github.com/pnpm/pnpm/releases/tag/v10.34.9)

### 🔺 Major Electron v45.0.0 · v44.9.3 · v43.8.3 · v42.11.18

A platform for building desktop apps with web technology.

- **v45.0.0**
  - Ships Chromium 156.0.8078.48, Node v24.22.0 and V8 15.6
  - Adds a MenuItem `badge` on macOS 14+
  - Adds a cross-platform window state save/restore API
  - Adds `app.configureWebAuthn()` for iCloud Keychain passkeys
  - Adds a Windows Error Reporting helper
- **Breaking changes in v45**
  - 32-bit builds removed
  - Synchronous `safeStorage` methods deprecated — scheduled for removal in v46
  - How screen-capture permission is reported changed
- **v44.9.1** — security fix responding to the compromised eMudhra intermediate certificate (GHSA-jr5w-w6x2-84p9)
- **v44.9.3 · v43.8.3** — patches backporting ANGLE, Chromium, PDFium, Skia and V8 fixes
- **v42.11.18** — the release notes warn that Electron 42 has reached end of support

Release notes: [v45.0.0](https://github.com/electron/electron/releases/tag/v45.0.0) · [v44.9.3](https://github.com/electron/electron/releases/tag/v44.9.3) · [v43.8.3](https://github.com/electron/electron/releases/tag/v43.8.3) · [v42.11.18](https://github.com/electron/electron/releases/tag/v42.11.18)

### Oxfmt v0.74.0

A JavaScript/TypeScript formatter.

- Formatter bug fixes — YAML, Markdown, JSDoc, TOML, BOM handling in config files, comment placement, parentheses and Vue bindings
- JSON now rejects invalid input with an error instead of silently dropping it
- Some performance improvements and docs updates

Release notes: [oxfmt v0.74.0](https://github.com/oxc-project/oxc/releases/tag/oxfmt_v0.74.0)

### Oxlint v1.89.0

A JavaScript/TypeScript linter (code checker).

- Many rules in the Vue 3, React, Promise, Node, Next.js, JSX a11y, JSDoc, Jest/Vitest, import, unicorn, TypeScript and ESLint plugin families promoted to recommended — may produce new warnings
- Fixed bugs in some ESLint and unicorn rules
- `react/jsx-key` is faster
- Changed how lone surrogates (unpaired Unicode code units) are preserved in static property and member names (breaking change)

Release notes: [oxlint v1.89.0](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.89.0)

### Next.js v16.4.3

A server-rendering React application framework.

- Fixed handling of Google Font URLs without extensions (in both bundlers)
- Fixed the app-page runtime being loaded in `proxy.ts`
- Reverted the Turbopack loader invalidation fix
- Keeps the OpenTelemetry request trace integration
- Avoids loading standalone React during server bootstrap

Release notes: [v16.4.3](https://github.com/vercel/next.js/releases/tag/v16.4.3)

### 🔺 Major Nx 24.0.0 · 24.0.1 · 23.3.1

A monorepo build system.

- **24.0.0**
  - Adds Angular 22.2 support
  - The dev server waits for readiness by default
  - Deprecated features such as the SCAM generator, Module Federation, the Remix generator/executor and Gradle plugin-v1 removed
- **Breaking changes**
  - Inferred project naming changed — task references may break because of project renames
  - Typecheck handed over to `@nx/js/typescript`
  - The dotnet restore target is now opt-in
- **24.0.1** — fixes about 24 issues involving the daemon, dev server readiness detection, caching, Rspack, Angular Rspack, Maven and Storybook
- **23.3.1** — a single fix that lets Angular packages declare Vitest 5 as a peer

Release notes: [24.0.0](https://github.com/nrwl/nx/releases/tag/24.0.0) · [24.0.1](https://github.com/nrwl/nx/releases/tag/24.0.1) · [23.3.1](https://github.com/nrwl/nx/releases/tag/23.3.1)

### Deno v2.9.8

A TypeScript/JavaScript runtime.

- Compiled binaries now check read permission for local files loaded with dynamic import
- Bare `deno run` supports zsh completion
- hyper and hyper-util updated to resolve a fetch idle-interval problem
- Fixes for the napi boundary and exception handling
- X.509v1 certificate handling aligned with OpenSSL
- `mock.reset()` improvements
- npm package link name validation
- The compromised eMudhra CA is now distrusted
- rand 0.9.x security update included

Release notes: [v2.9.8](https://github.com/denoland/deno/releases/tag/v2.9.8)

### FastAPI 0.157.0 to 0.162.0

A Python web framework.

- Form models and query/header/cookie parameter models extended — combining them and using them as optional or union types
- Form media types are kept in the OpenAPI output
- Fixed the schema of nullable form unions
- **Breaking changes**
  - From 0.162.0, omitted `bool` and `bool | None` form fields no longer become `False`; they use the declared default or raise a missing-required error
  - From 0.160.0, a parameter model's `extra` setting applies to every field submitted in the same location, including fields declared elsewhere

Release notes: [0.162.0](https://github.com/fastapi/fastapi/releases/tag/0.162.0) · [0.160.0](https://github.com/fastapi/fastapi/releases/tag/0.160.0)

### Grafana Tempo v3.1.1 · v3.0.5 · v2.10.10

A distributed tracing backend.

- **v3.1.1** — updates Go to 1.27.3 and resolves several CVEs
- **v3.0.5 · v2.10.10** — fix CVE-2026-111943 with Go 1.26.10
- **v2.10.9 (the earlier of the two 2.10 patches)** — fixed many CVEs through Go 1.26.9 and updates to golang.org/x/net, grpc and OpenTelemetry

Release notes: [v3.1.1](https://github.com/grafana/tempo/releases/tag/v3.1.1) · [v3.0.5](https://github.com/grafana/tempo/releases/tag/v3.0.5) · [v2.10.10](https://github.com/grafana/tempo/releases/tag/v2.10.10)

### Homebrew 7.0.11

A package manager for macOS/Linux.

- **7.0.11 (about 43 changes)**
  - Verifies API formula patch downloads
  - Official formula provenance verification is mandatory
  - Honors checksums declared in casks
  - New casks need a `zap` stanza
  - New casks that require Rosetta are rejected
- **7.0.10 (about 50 changes)**
  - Trust for tap redirects
  - Stricter bottle attestation (build provenance) verification
  - Vulnerability-aware package management
  - Protection of Brewfile formulae during cleanup
  - Mandatory livecheck for new packages

Release notes: [7.0.11](https://github.com/Homebrew/brew/releases/tag/7.0.11) · [7.0.10](https://github.com/Homebrew/brew/releases/tag/7.0.10)

### Vite v8.3.5

A frontend build tool.

- **Build fixes**
  - Chunk import maps
  - Preload dependencies
- **Bundled dev mode fixes**
  - Server origin in asset URLs
  - UTF-8 fallback page
  - `import.meta.env` define
  - Source-map error stacks
  - HMR propagation
- Fixed CSS `url()` handling
- Fixed optimizer lockfile hashing
- Fixed subpath imports
- Fixed socket error handling
- Internal cleanups such as source-map performance work and an Oxlint migration

Release notes: [v8.3.5](https://github.com/vitejs/vite/releases/tag/v8.3.5)

### Falco 0.45.1

A cloud-native runtime security tool.

- On kernels without modern eBPF support (for example kernel 5.4 on Ubuntu 20.04), deb/rpm packages no longer stay half-configured
- `file_output`'s `keep_alive` reopens the file at the next alert after a write failure (such as a full disk) and keeps writing
- Fixed a crash caused by a race between Prometheus metrics scraping and event processing
- Falco no longer exits when a watched file disappears during a rules reload

Release notes: [0.45.1](https://github.com/falcosecurity/falco/releases/tag/0.45.1)

### Hono v4.13.14

A web framework for edge environments.

- `serve-static` handles only GET/HEAD
- `serve-static` honors `Accept-Encoding` q-values for precompressed files
- Regex parameters in `basePath()` now match the router
- Duplicate path parameters keep the first value
- `getPath` is not allowed when strict is false
- JSX `cloneElement` preserves self-closing void elements
- Bearer auth's `MessageFunction` can return a `Response`
- The hono peer range allows v5 prereleases

Release notes: [v4.13.14](https://github.com/honojs/hono/releases/tag/v4.13.14)

### Kyverno v1.19.2

A Kubernetes policy engine.

- **24 published security advisories fixed (9 Critical, 14 High, 1 Moderate)**
  - Script-injection hardening
  - API path and namespace restrictions
  - Image verification
  - CEL cost limits
  - generate protections
- Performance, CI and dependency updates
- Policy and RBAC behavior may change

Release notes: [v1.19.2](https://github.com/kyverno/kyverno/releases/tag/v1.19.2)

### OpenSearch 3.9.0 · 2.19.7

A distributed search engine.

- **3.9.0**
  - Adds a DELETE task API for stored task results
  - Adds deployment drain/finish APIs for zero-downtime node rollouts
  - Adds per-action adaptive concurrency limits
  - Adds virtual thread executor support
  - Adds a pull-based ingestion payload decoder framework
  - Adds automatic remote store restore on node loss
  - Aggregation, cache and translog performance improved
  - Completion suggester fix (CVE-2026-63136)
  - Log4j fix (CVE-2026-49844)
  - `RestHighLevelClient` is deprecated — plan to move to `opensearch-java`
- **2.19.7**
  - Adds a hot_threads snapshot cap
  - Adds a query_string nesting depth limit
  - Adds a completion suggester regex state cap
  - Disables Mustache partial resolution in search templates
  - Adds fs repository `base_path` validation

Release notes: [3.9.0](https://github.com/opensearch-project/OpenSearch/releases/tag/3.9.0) · [2.19.7](https://github.com/opensearch-project/OpenSearch/releases/tag/2.19.7)

### Turborepo v2.11.10

A JavaScript/TypeScript monorepo build system.

- Non-recursive Turbo commands allowed in root tasks
- Fixed a hang at exit on Windows with pnpm batch shims
- Tool-managed directories excluded from local dependency inputs
- File hashing now matches git's binary detection — the hashing change can cause a one-time increase in cache misses
- Cached symlinks are restored even when output already exists
- Stops trusting the compromised eMudhra intermediate certificate

Release notes: [v2.11.10](https://github.com/vercel/turborepo/releases/tag/v2.11.10)

### Argo CD v3.5.6 · v3.4.12 · v3.3.18

A Kubernetes deployment (GitOps) tool.

- **All three lines**
  - Fixed SSH repository fetch through a SOCKS5 proxy
  - Fixed the reporting of server-side diffs for fields removed by another manager
  - DOMPurify and Go updated
- **v3.5.6** — fixes gRPC SRV lookups
- **v3.3.18** — a security fix related to the eMudhra CA certificate

Release notes: [v3.5.6](https://github.com/argoproj/argo-cd/releases/tag/v3.5.6) · [v3.4.12](https://github.com/argoproj/argo-cd/releases/tag/v3.4.12) · [v3.3.18](https://github.com/argoproj/argo-cd/releases/tag/v3.3.18)

### 🔺 Major Bazel 9.3.1 · 8.8.2 · 7.7.2

A build tool.

- **All three LTS lines** — remove the eMudhra and Sectigo AAA root CA certificates, whose trust was revoked after a private-key leak, from the bundled JDK
- **9.3.1**
  - Preserves packages of top-level alias chains when the pre-execution cache is discarded
  - Closes the lock file channel when lock acquisition fails
  - Rewinds and reruns actions whose outputs were lost before download

Release notes: [9.3.1](https://github.com/bazelbuild/bazel/releases/tag/9.3.1) · [8.8.2](https://github.com/bazelbuild/bazel/releases/tag/8.8.2) · [7.7.2](https://github.com/bazelbuild/bazel/releases/tag/7.7.2)

### Biome v2.6.3

A frontend linter/formatter toolchain.

- A large batch of nursery (experimental) lint rules added for JavaScript, CSS, Vue, Playwright and TanStack Query
- Fixed bugs in the JS/TS/Markdown formatters, GraphQL and CSS
- The CLI default reporter's summary is now written to stderr — CI scripts that parse stdout may appear to lose the summary

Release notes: [v2.6.3](https://github.com/biomejs/biome/releases/tag/%40biomejs%2Fbiome%402.6.3)

### celld v0.6.3

A self-operable distributed durable object.

- Outbound TLS no longer trusts emSign ECC Root CA - G3 and the 8 eMudhra intermediate CAs whose keys were exposed
- rustls upgraded to 0.23.46, fixing acceptance of messages at encryption-level boundaries in the TLS 1.3 handshake (GHSA-2mjx-qc3c-rqvc)
- Nodes refuse to acquire a cell that has no ownership record but still has LTX in the bucket, logging "celld ownership record lost" at most once per 10 seconds per cell
- If v0.6.2 nodes are mixed in, a v0.6.2 node may start a cell with lost ownership records as empty — bring every node to v0.6.3

Release notes: [v0.6.3](https://github.com/denoland/celld/releases/tag/v0.6.3)

### Consul v2.1.0

A service discovery and configuration tool.

- Adds OIDC logout
- Adds HTTP2/gRPC support in API Gateway
- Adds a feature-gate framework
- Security dependencies upgraded
- **Includes breaking changes**
  - Enterprise request bodies now have a default 512 KiB limit
  - Transparent proxy moved from iptables to nftables — nodes must support nftables
  - Token permissions for leaf certificates and health checks are stricter

Release notes: [v2.1.0](https://github.com/hashicorp/consul/releases/tag/v2.1.0)

### Crossplane v2.4.3 · v2.3.7 · v2.2.7 · v1.20.14

A Kubernetes add-on for managing external infrastructure.

- **v2.4.3**
  - Updates Go to 1.26.10 and removes the compromised eMudhra root
  - Stops caching truncated package downloads
  - Fixes Usage label rewriting
  - Allows XR scaling for crossplane-edit/admin
- **v2.3.7** — the same fixes plus fail-closed claim handling when XRDs cannot be listed
- **v2.2.7** — the same Go, download and Usage fixes with dependency updates
- **v1.20.14** — a security-only patch with Go 1.26.10 and a new distroless base image

Release notes: [v2.4.3](https://github.com/crossplane/crossplane/releases/tag/v2.4.3) · [v2.3.7](https://github.com/crossplane/crossplane/releases/tag/v2.3.7) · [v2.2.7](https://github.com/crossplane/crossplane/releases/tag/v2.2.7) · [v1.20.14](https://github.com/crossplane/crossplane/releases/tag/v1.20.14)

### Gradle 9.8.2

A Java build tool.

- Java 27 support
- Reuse of Maven mirror settings
- Links to problem locations in build output

Release notes: [9.8.2](https://github.com/gradle/gradle/releases/tag/v9.8.2)

### ollama v0.40.11 (4 patches)

A tool for running open models locally.

- **v0.40.11**
  - Speech generation on macOS through `ollama run` and the `/v1/audio/speech` endpoint
  - Adds the d3 decision model family (2B–27B)
- **v0.40.10** — adds NVIDIA Nemotron 3.5 Bolt E4B (Gemma 4-based vision-language, 128K context)
- **v0.40.8** — introduces Flint, an MoE coding model (40B total, about 2.5B active, 262K context), starting macOS-only
- **v0.40.9**
  - Extends Flint to Linux and Windows
  - Reports streaming generation failures
  - Passes cloud model context settings to coding tools

Release notes: [v0.40.11](https://github.com/ollama/ollama/releases/tag/v0.40.11)

### React Native Skia v3.8.0 · v3.7.4 · v2.15.2

A 2D graphics (Skia) library for React Native.

- **v3.8.0**
  - Fixes factory method names that repeated the namespace
  - Removes `SkiaPictureView` — if you use it, migrate off it before upgrading
- **v3.7.x (5 patches)**
  - Updates to Skia m157
  - Adds an Android triple-FIFO swapchain
  - Adds full refresh rate presentation on ProMotion devices
  - Adds Canvas children rendering via the React 19.2 reconciler
  - Adds recorder pooling
  - Exposes device loss to JS
- **v2.15.2** — a 2.x backport fixing native view ID handling, Metal device retention and more

Release notes: [v3.8.0](https://github.com/wcandillon/react-native-skia/releases/tag/v3.8.0) · [v3.7.4](https://github.com/wcandillon/react-native-skia/releases/tag/v3.7.4) · [v2.15.2](https://github.com/wcandillon/react-native-skia/releases/tag/v2.15.2)

### Rolldown v1.2.15

A JavaScript/TypeScript bundler.

- New `isBundled` option selects the browser external stub format
- Entry modules are marked in the HMR module graph
- Module starts are now marked with `// <id>` comments instead of `#region` — check any tools that depend on bundle output text
- Fixed `this.resolve` recursion among `skipSelf: true` plugins
- Fixed external require when ssr.target is webworker
- Fixed wrapping only static-specifier dynamic imports with `__vitePreload`
- Fixed eager module wrapping under strict execution order
- oxc bumped to 0.155.0

Release notes: [v1.2.15](https://github.com/rolldown/rolldown/releases/tag/v1.2.15)

### Rstest v0.12.4

A testing framework built on Rspack.

- **Screenshot testing added to browser mode**
  - The `toMatchScreenshot()` matcher compares an element or whole page against a baseline image and saves actual and diff images on mismatch
  - Page screenshots default to the viewport, with a `fullPage` option
- `locator.pressSequentially` added
- Hydration support in browser-react `render`
- `--trace` in the programmatic API
- Host-side merging of raw coverage in coverage-v8
- Retries for workers killed by OOM

Release notes: [v0.12.4](https://github.com/web-infra-dev/rstest/releases/tag/v0.12.4)

### Spring AI v2.0.2

Spring's application framework for AI engineering.

- Includes Anthropic SDK 2.72.0
- Adds observability for TTS, transcription and Stability AI image models
- Adds Redis vector store metadata configuration
- Adds a stateless MCP server customizer
- Many bugs fixed in the Cassandra, Anthropic, OpenAI, Ollama, Bedrock and Neo4j integrations
- OpenAI SDK moved to 4.80.0 and AWS SDK to 2.55.14

Release notes: [v2.0.2](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.2)

### Spring Modulith 2.1.2 · 2.0.9 · 1.4.14

A tool for building modular Spring Boot applications.

- **2.1.2**
  - Makes `@ApplicationModuleTest` work in nested test classes on Spring Boot 4.2
  - Fixes about 15 issues including event publication resubmission, MongoDB archive mode, the staleness monitor, event hashing and AOT initializer ordering
- **2.0.9**
  - Backports the same fixes to the 2.0 line
  - Fixes a shared module listing itself as an allowed target
- **1.4.14**
  - Fixes a shared module listing itself as an allowed target
  - Fixes `WorkingDirectoryChangesDetector` failing in git submodule work trees

Release notes: [2.1.2](https://github.com/spring-projects/spring-modulith/releases/tag/2.1.2) · [2.0.9](https://github.com/spring-projects/spring-modulith/releases/tag/2.0.9) · [1.4.14](https://github.com/spring-projects/spring-modulith/releases/tag/1.4.14)

### Spring Vault 4.1.1

Spring's secrets management library.

- Fixed `RestClientAdapter` dropping POST bodies
- Fixed a health status deserialization problem
- Fixed a `CertificateBundle` type error
- Fixed a null value error in `SecretLeaseCreatedEvent`
- Dependencies such as Spring Framework, Jackson and Bouncy Castle upgraded

Release notes: [4.1.1](https://github.com/spring-projects/spring-vault/releases/tag/4.1.1)

### Storybook v10.6.4 (2 patches)

A UI component development tool.

- **v10.6.3**
  - Adds Vitest 5 support
  - Fixes an app-router mock crash with Next.js 16.4
  - Fixes the `ArgsStore` return type
- **v10.6.4** — a single fix that skips registering the TypeScript loader hook in Jest

Release notes: [v10.6.4](https://github.com/storybookjs/storybook/releases/tag/v10.6.4) · [v10.6.3](https://github.com/storybookjs/storybook/releases/tag/v10.6.3)

### Terraform v1.17.0 · v1.16.7

An Infrastructure as Code tool.

- **v1.17.0**
  - Variables and locals allowed in provider requirements
  - Adds the `-minimal-refresh` plan option
  - Terraform Policy is generally available (GA)
  - The init log prints provider versions
  - Mock providers support ephemeral resources
  - Fixed panics in the `pow` and `log` functions
  - Adds a `format_version` field to JSON output
- **v1.16.7**
  - Fixes a panic when running `terraform test` against schemas with deprecated values
  - Built with Go 1.26.10, so it no longer trusts certificates chained through the compromised eMudhra intermediate CA

Release notes: [v1.17.0](https://github.com/hashicorp/terraform/releases/tag/v1.17.0) · [v1.16.7](https://github.com/hashicorp/terraform/releases/tag/v1.16.7)
