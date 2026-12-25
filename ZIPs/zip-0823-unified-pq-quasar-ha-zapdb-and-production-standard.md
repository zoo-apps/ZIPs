---
zip: 0823
title: "Unified Post-Quantum Transport, Quasar HA, ZapDB Storage, and Production Workload Standard"
description: "Binding Zoo production standard aligning with Hanzo and Lux: Two-Tier Post-Quantum Cryptography (Pure-PQ MLKEM1024 + ML-DSA-65/87 internal, X25519MLKEM768 edge, hard ban on P-256/ECDSA/RSA/TLS 1.2), Unified Quasar HA via hanzo.ai/ha@v1.1.3+ and zap-proto.io/go@v1.9.7+, native luxfi/zapdb@v1.10.7+ replacing bbolt, native Hanzo IAM JWTs, sovereign oci.hanzo.ai-only digest-pinned multi-arch single workloads (banning ghcr.io), authoritative pkg.hanzo.ai first-party package publishing (npm/PyPI public mirrors permitted alongside), canonical zoo.ngo/* Go module import paths, hanzoai/tasks scheduling, and Kata kata-clh microVM isolation."
author: "Zoo Labs Foundation"
status: Final
type: Standards Track
category: Security
implementation-go: shipped
implementation-rust: partial
implementation-cpp: partial
network: Zoo Network
repository: https://github.com/hanzoai/ha
created: 2026-12-17
tags: [post-quantum, ml-kem-1024, ml-dsa-65, ml-dsa-87, x25519mlkem768, quasar, ha, zapdb, bbolt-ban, iam, kata-clh, tasks, production-standard]
requires: [5, 14, 15, 43, 419, 803, 811, 816, 818, 822]
related-lps: [LP-0100, LP-0110, LP-0185, LP-0400, LP-4030, LP-4450, LP-4970, LP-5220, LP-10602]
related-hips: [HIP-0079, HIP-0088, HIP-0103, HIP-0302, HIP-1146, HIP-1482, HIP-1484]
---

# ZIP-0823: Unified Post-Quantum Transport, Quasar HA, ZapDB Storage, and Production Workload Standard

## Abstract

ZIP-0823 establishes Zoo Network's binding production alignment with the unified **Hanzo + Lux + Zoo** infrastructure, cryptography, storage, and runtime standard. All Zoo services — across Zoo L2 / Sovereign chain gateways (`200200` / `200201` / `200202`), Proof of AI (PoAI), block explorers, bridges, AI registries, and data services — MUST conform to four non-negotiable pillars:

1. **Two-Tier Post-Quantum Cryptography (Ban P-256)**:
   - **Internal mesh (Pure-PQ)**: `TLS 1.3` with **NIST FIPS 203 `MLKEM1024`** key exchange and **NIST FIPS 204 `ML-DSA-65` / `ML-DSA-87`** mutual authentication (`mTLS`) via `zap-proto.io/go@v1.9.7+` and `hanzo.ai/ha@v1.1.3+`. `P-256`, `P-384`, `P-521`, ECDSA, RSA, X25519-only, and TLS 1.2 (or lower) are banned and MUST fail closed.
   - **Public edge (Hybrid-PQ)**: `TLS 1.3` with **`X25519MLKEM768`** across `zoo.ngo`, `*.zoo.ngo`, `zoo.network`, `*.zoo.network`, and all public Zoo HTTPS/RPC endpoints — zero `P-256`, zero `TLS 1.2`.
2. **Unified Quasar HA**: One Quasar HA consensus and epoch-fencing authority (`hanzo.ai/ha@v1.1.3+`) across all Zoo L2, PoAI, explorer, bridge, and data services — zero Raft, Redis Sentinel, or Apache ZooKeeper / ClickHouse Keeper sprawl.
3. **Native `luxfi/zapdb` Embedded Storage (Ban `bbolt`)**: `github.com/luxfi/zapdb@v1.10.7+` replaces `bbolt`, `boltdb`, and `hashicorp/raft-boltdb` across every Zoo repository and runtime, backed by verified Apple M1 Max receipts (**`2,033×` faster `WriteTx`**, **`2.04 ms` Pure-PQ mTLS**, **`3.43 ms` certified failover**).
4. **Native IAM, Sovereign `oci.hanzo.ai` / `pkg.hanzo.ai` Registries, Canonical `zoo.ngo/*` Go Imports, One-Workload, One-Scheduler & Kata MicroVM Isolation**: Native Hanzo IAM (`hanzo.id`) `ML-DSA-65` JWTs only, digest-pinned multi-arch (`linux/amd64`, `linux/arm64`) single workloads per service hosted exclusively on the sovereign, S3-backed, IAM-gated **`oci.hanzo.ai`** registry (`oci.hanzo.ai/zooai/*`; `ghcr.io` and external third-party registries banned for production), authoritative publication of all first-party packages (npm `@zooai/*`/`@hanzo/*`/`@luxfi/*`, PyPI, Go modules, Cargo crates, Helm charts) to the sovereign, S3-backed, IAM-gated **`pkg.hanzo.ai`** registry (public registries such as `registry.npmjs.org` and `pypi.org` permitted as secondary public distribution mirrors, never as the sole authoritative home), **`zoo.ngo/*`** (`zoo.ngo/<repo>`) as Zoo's canonical Go module vanity import path resolving to `https://git.hanzo.ai/zooai/<repo>.git`, `hanzoai/tasks` as the single canonical scheduler, and Kata Containers (`kata-clh`) microVMs for all untrusted compute and builds.

## Motivation

Zoo operates across chain consensus ([ZIP-0015](./zip-0015-zoo-l2-chain-architecture.md), [ZIP-0822](./zip-0822-tri-network-co-validation-poai-and-pq-public-goods.md)), decentralized AI training and inference ([ZIP-0419](./zip-0419-proof-of-ai-consensus.md)), cross-ecosystem bridging ([ZIP-0808](./zip-0808-zoo-bridge.md), [ZIP-0818](./zip-0818-bridge-pq-only-profile.md)), and encrypted state replication ([ZIP-0803](./zip-0803-encrypted-streaming-replication.md)). Running divergent TLS curves (`P-256` / classical ECDHE), competing coordination daemons (Raft, Sentinel, ZooKeeper), legacy copy-on-write B+tree stores (`bbolt`), bespoke auth layers, floating container tags, ad-hoc cron schedules, or shared-kernel containers for untrusted AI compute creates security regressions and operational drift across the tri-network estate.

ZIP-0823 locks a single, measurable production contract shared across Hanzo, Lux, and Zoo with zero compatibility shims and CI-enforced failure modes.

## Specification

The key words MUST, MUST NOT, REQUIRED, SHALL, SHALL NOT, SHOULD, SHOULD NOT, RECOMMENDED, MAY, and OPTIONAL in this document are to be interpreted as in RFC 2119.

### 1. Two-Tier Post-Quantum Cryptography (Ban P-256)

Every network boundary in Zoo MUST enforce exactly one of two cryptographic tiers. Classical fallback and version downgrade are prohibited.

| Tier | Scope | Mandatory Protocol & Primitives | Reference Modules | Banned Primitives (Fail Closed) |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1 — Internal Pure-PQ** | Service-to-service RPC, ZAP mesh, Quasar HA consensus/fencing, bridge relays, replication traffic, explorer-to-node links | `TLS 1.3` + **FIPS 203 `MLKEM1024`** + **FIPS 204 `ML-DSA-65` / `ML-DSA-87`** mTLS | `zap-proto.io/go@v1.9.7+`, `hanzo.ai/ha@v1.1.3+` | `P-256`, `P-384`, `P-521`, ECDSA, RSA, X25519-only, classical ECDHE, TLS 1.2 or lower |
| **Tier 2 — Public Edge** | `zoo.ngo`, `*.zoo.ngo`, `zoo.network`, `*.zoo.network`, public Zoo RPC, Explorer, Bridge, DEX, and AI HTTPS ingress | `TLS 1.3` + **`X25519MLKEM768`** (via approved `hanzoai/ingress` / `gateway`) | `hanzoai/ingress`, `zap-proto.io/go@v1.9.7+` | `P-256`, `P-384`, `P-521`, TLS 1.2 or lower, classical-only ECDHE |

Normative Tier 1 & Tier 2 rules:

1. **Zero `P-256` Anywhere**: NIST classical curves (`P-256` / `secp256r1` / `prime256v1`, `P-384`, `P-521`) MUST NOT be offered in TLS `supported_groups`, certificate key generation, internal mTLS identities, or ZAP session handshakes.
2. **Default Strict Pure-PQ with Explicit Legacy Opt-Out**: Internal Zoo services MUST enforce Pure-PQ `TLS 1.3` with **NIST FIPS 203 `ML-KEM-1024`** (`MLKEM1024`) key exchange and **NIST FIPS 204 `ML-DSA-65`** (standard) or **`ML-DSA-87`** (high-value treasury, bridge governance, and root CA) mutual authentication (`mTLS`) **by default and fail-closed** through `zap-proto.io/go@v1.9.7+` and `hanzo.ai/ha@v1.1.3+`. Any peer presenting an ECDSA, RSA, or X25519-only handshake on internal paths MUST be rejected prior to application frame processing. Interoperability with legacy classical peers is permitted **only** via an explicit, typed opt-out scoped to an external edge adapter boundary — never via silent downgrade or ambient environment switches.
3. **Public Edge Lock**: All public ingress listeners for `zoo.ngo`, `zoo.network`, and Zoo services MUST enforce `MinVersion = TLS 1.3` and negotiate **`X25519MLKEM768`**. `TLS 1.2` and `P-256` curves MUST be disabled at the edge terminator.
4. **Relationship to Prior PQ ZIPs**: This section sharpens [ZIP-0005](./zip-0005-post-quantum-security-for-defi-nfts.md), [ZIP-0803](./zip-0803-encrypted-streaming-replication.md), and [ZIP-0816](./zip-0816-session-kem.md) by mandating Pure-PQ `ML-KEM-1024 + FIPS 204 ML-DSA-65/87` as the default strict posture for all internal transport with explicit opt-out required for legacy external adapters.

### 2. Unified Quasar HA Consensus & Fencing

Zoo MUST standardize on a **single Quasar HA consensus and fencing control plane** (`hanzo.ai/ha@v1.1.3+` over `zap-proto.io/go@v1.9.7+`, aligned with [ZIP-0811](./zip-0811-q-chain-finality-blocks.md), [ZIP-0822](./zip-0822-tri-network-co-validation-poai-and-pq-public-goods.md), `HIP-1482`, and `LP-0400`):

| Zoo Service Plane | Quasar HA Responsibility | Prohibited Legacy Coordinator |
| :--- | :--- | :--- |
| **Zoo L2 / Sovereign Chain Gateways** | Active-passive / quorum RPC failover, state snapshot fencing | `hashicorp/raft`, `etcd/raft` |
| **Proof of AI (PoAI) Coordinators** | Epoch assignment lease, verifier quorum fencing, receipt dedup | Standalone `etcd`, ZooKeeper |
| **Block Explorers & GraphQL Indexers** | Single-writer indexer lease, cursor commit fencing | Redis Sentinel, ad-hoc DB locks |
| **Zoo Bridge & Relayers** | Nonce-ordered relay authority, PQ quorum handoff ([ZIP-0818](./zip-0818-bridge-pq-only-profile.md)) | Bespoke Raft, static active-only |
| **Data Services & S3 Replication** | Quasar S3 master lease, SQLite/ZapDB write fencing ([ZIP-0803](./zip-0803-encrypted-streaming-replication.md)) | NuRaft, ClickHouse Keeper, Sentinel |

Normative Quasar HA rules:

1. **Zero Secondary Consensus Sprawl**: Deploying `hashicorp/raft`, `etcd/raft`, `NuRaft`, Redis Sentinel, Apache ZooKeeper, ClickHouse Keeper ensembles, or custom leader-election loops alongside Quasar is strictly prohibited.
2. **Monotonic Fencing Tokens**: Every stateful writer (database primary, S3 replication writer, indexer cursor, PoAI coordinator, bridge relayer) MUST present a Quasar-certified monotonic fencing epoch verified fail-closed before mutating state.
3. **Wire-Protocol Adapters Terminate at Quasar**: Services requiring etcd v3 or Keeper wire compatibility MUST connect through the Quasar adapter boundary (`LP-0400`, [ZIP-0822](./zip-0822-tri-network-co-validation-poai-and-pq-public-goods.md)) rather than running an independent consensus engine.

### 3. Native `luxfi/zapdb` Embedded Storage (Ban `bbolt`)

**`github.com/luxfi/zapdb` (`v1.10.7+`)** is the mandatory embedded key-value and consensus-log storage engine across all Zoo services, HA modules, bridge relay state stores, and ZAP-replicated storage layers ([ZIP-0803](./zip-0803-encrypted-streaming-replication.md)):

1. **Hard Ban on `bbolt` & Forks**: Direct or transitive dependencies on `go.etcd.io/bbolt`, `github.com/boltdb/bolt`, and `github.com/hashicorp/raft-boltdb` MUST be removed from all Zoo services, HA packages, and operators. New code MUST NOT import them, and CI MUST fail on their presence in `go.mod` / `go.sum` for Zoo HA and storage modules.
2. **Minimum Version Pin**: Services MUST pin `github.com/luxfi/zapdb` at **`v1.10.7`** or newer, `zap-proto.io/go` at **`v1.9.7`** or newer, and `hanzo.ai/ha` at **`v1.1.3`** or newer.
3. **ZAP Replication Compatibility**: Embedded `zapdb` instances replicating to S3 follow the encrypted ZAP binary frame protocol (`0x5A415001`) and `age` PQ encryption defined in [ZIP-0803](./zip-0803-encrypted-streaming-replication.md), transported over Tier 1 Pure-PQ mTLS.

#### Verified Reference Benchmarks (Apple M1 Max)

The mandated production stack (`luxfi/zapdb@v1.10.7+`, `zap-proto.io/go@v1.9.7+`, `hanzo.ai/ha@v1.1.3+`) has been verified on Apple M1 Max reference hardware with the following receipts:

| Measurement | Metric / Result | Scope & Stack |
| :--- | :--- | :--- |
| **`WriteTx` Storage Throughput** | **`2,033×` faster** vs `bbolt` | `github.com/luxfi/zapdb@v1.10.7+` replacing `bbolt` |
| **Pure-PQ mTLS Handshake** | **`2.04 ms`** | `TLS 1.3 + MLKEM1024 + ML-DSA-65/87` (`zap-proto.io/go@v1.9.7+`) |
| **Certified Quasar HA Failover** | **`3.43 ms`** | Fenced leader handoff (`hanzo.ai/ha@v1.1.3+` + `zapdb@v1.10.7+` + Pure-PQ mTLS) |

### 4. Native IAM, One-Workload, One-Scheduler & Kata MicroVM Isolation

Every production Zoo deployment MUST enforce four operational invariants:

1. **Native Hanzo IAM JWTs Only**:
   - All human, API, and service-to-service authorization in Zoo MUST validate native **Hanzo IAM (`hanzo.id`)** JWTs signed with **FIPS 204 `ML-DSA-65`** against canonical IAM JWKS endpoints.
   - Bespoke authentication middleware, local password stores, static shared admin tokens, custom OTP flows, and competing auth gates are prohibited.
   - SuperAdmin privilege MUST be evaluated by one predicate everywhere: IAM-validated `owner == "admin"` in the reserved admin organization (organization-level `isAdmin` MUST NOT grant SuperAdmin).
2. **One-Workload Per Service & Sovereign Registries (`oci.hanzo.ai` / `pkg.hanzo.ai`)**:
   - Each Zoo service MUST run as **one canonical workload** per environment — no duplicate deployments, shadow legacy stacks, or competing ingress controllers (`hanzoai/ingress` / `gateway` only; no ad-hoc nginx/caddy substitutes).
   - Every production container image MUST be built multi-arch (**`linux/amd64` + `linux/arm64`**), published exclusively to the sovereign, S3-backed, Hanzo IAM-gated **`oci.hanzo.ai`** registry under `oci.hanzo.ai/zooai/*`, and referenced in production manifests exclusively by immutable SHA-256 digest (`oci.hanzo.ai/zooai/<service>@sha256:<digest>`). External third-party container registries — specifically `ghcr.io` — are **BANNED** for production images, and floating tags (`:latest`, `:main`, or unpinned semver tags) MUST be rejected by deployment validation.
   - Every first-party package across Zoo, Hanzo, and Lux — including npm packages (`@zooai/*`, `@hanzo/*`, `@luxfi/*`), PyPI distributions, Go modules, Cargo crates, and Helm charts — MUST be published to the sovereign, S3-backed, Hanzo IAM-gated **`pkg.hanzo.ai`** registry. Public registries (`registry.npmjs.org`, `pypi.org`, `crates.io`, `proxy.golang.org`) remain **PERMITTED** as secondary public distribution mirrors alongside `pkg.hanzo.ai` for external developer convenience, **MUST NEVER** serve as the sole authoritative home for any first-party release, and internal CI/CD MUST be able to resolve every first-party dependency directly from `pkg.hanzo.ai`.
   - **Canonical Go Module Import Paths (`zoo.ngo/*`)**: All first-party Zoo Go modules MUST use **`zoo.ngo/*`** (`zoo.ngo/<repo>`) as their canonical module import path (aligned with `hanzo.ai/*`, `lux.network/*`, and `zap-proto.io/*`). Edge ingress MUST serve `https://zoo.ngo/<repo>?go-get=1` (including subpackage paths `https://zoo.ngo/<repo>/<subpkg>?go-get=1`) with `<meta name="go-import" content="zoo.ngo/<repo> git https://git.hanzo.ai/zooai/<repo>.git">` and `go-source` / refresh metadata pointing to `https://factory.hanzo.ai/zooai/<repo>`. Using `zoo.network/*` or raw `github.com/zooai/*` as canonical Go module import paths for Zoo repositories is prohibited.
3. **One Canonical Scheduler (`hanzoai/tasks`)**:
   - All scheduled, recurring, delayed, and durable asynchronous jobs across Zoo (PoAI epoch settlement, conservation split sweeps, explorer compactions, PQ certificate/key rotations, backup integrity probes) MUST be registered with and executed by **`hanzoai/tasks`**.
   - Ad-hoc Kubernetes `CronJob` sprawl, host `crontab` entries, and uncoordinated in-process ticker loops for cluster-wide jobs are prohibited.
4. **Kata MicroVM Isolation (`kata-clh`) for Untrusted Compute & Builds**:
   - All untrusted compute — including PoAI model training and inference ([ZIP-0419](./zip-0419-proof-of-ai-consensus.md), `HIP-1146`), user-submitted code/agent sandboxes, and remote CI/BuildKit image builds — MUST execute inside hardware-virtualized **Kata Containers (`RuntimeClass: kata-clh`, Cloud Hypervisor)** microVMs.
   - Executing untrusted code or remote builds inside shared-kernel `runc` containers or privileged Docker-in-Docker pods is forbidden.

### 5. CI & Runtime Conformance Gates

Conforming Zoo repositories and cluster deployments MUST pass the following automated gates before merge or release:

| Gate | Requirement Checked | Failure Condition |
| :--- | :--- | :--- |
| **TLS & Crypto Audit** | Tier 1 internal listeners (`MLKEM1024 + ML-DSA-65/87`) and Tier 2 public edge (`TLS 1.3 + X25519MLKEM768`) | Any `P-256`/`P-384`/`P-521`, ECDSA/RSA internal cert, X25519-only internal link, or `TLS 1.2` handshake |
| **Dependency Ban Check** | `go.mod` / `go.sum` scan across Zoo Go services | Any `go.etcd.io/bbolt`, `github.com/boltdb/bolt`, `hashicorp/raft-boltdb`, `hashicorp/raft`, or `etcd/raft` dependency |
| **Module Floor Check** | Minimum version verification | `zap-proto.io/go < v1.9.7`, `hanzo.ai/ha < v1.1.3`, or `github.com/luxfi/zapdb < v1.10.7` |
| **IAM Auth Check** | API route and middleware audit | Any non-IAM JWT verifier, local password/OTP table, or unauthenticated privileged route |
| **Manifest Digest & Workload Gate** | Production Kubernetes / Universe manifest lint | Any `ghcr.io` or other external third-party registry production image reference (non-`oci.hanzo.ai`), unpinned image tags, single-arch-only builds, duplicate service workloads, or ad-hoc `CronJob` replacing `hanzoai/tasks` |
| **Sovereign Package Registry & Go Import Gate** | Release, publish, and `go.mod` audit across npm (`@zooai/*`/`@hanzo/*`/`@luxfi/*`), PyPI, Go (`zoo.ngo/*`), Cargo, Helm | Any first-party package published solely to an external public registry (`registry.npmjs.org`, `pypi.org`, `crates.io`) without authoritative publication to `pkg.hanzo.ai`, or any Zoo Go module declaring `zoo.network/*` or `github.com/zooai/*` instead of canonical `zoo.ngo/<repo>` resolving to `https://git.hanzo.ai/zooai/<repo>.git` |
| **Sandbox Isolation Gate** | Pod spec check for PoAI, sandbox, and build runners | Missing `runtimeClassName: kata-clh` or privileged `runc` execution |

## Security Considerations

- **Elimination of Quantum-Vulnerable Curves & Downgrades**: Banning `P-256`/`P-384`/`P-521`, ECDSA/RSA, X25519-only internal links, and TLS 1.2 closes both Harvest-Now-Decrypt-Later (HNDL) and active downgrade vectors across Zoo's internal mesh while maintaining browser/client interoperability at the public edge via `TLS 1.3 + X25519MLKEM768`.
- **Elimination of Split-Brain & Storage Stalls**: Consolidating onto `hanzo.ai/ha@v1.1.3+` over `luxfi/zapdb@v1.10.7+` removes multi-consensus split-brain surfaces (Raft vs Sentinel vs ZooKeeper) and eliminates `bbolt` write-lock bottlenecks, achieving `3.43 ms` certified failover with `2.04 ms` Pure-PQ mTLS.
- **Hardware-Boundary Containment**: Running untrusted PoAI jobs, sandboxes, and builds inside `kata-clh` microVMs ensures guest kernel compromises cannot escape into host validators, KMS credentials, or co-located Zoo services.
- **Zero-Trust Identity & Sovereign Supply Chain**: Requiring `ML-DSA-65` Hanzo IAM JWTs, digest-pinned multi-arch `oci.hanzo.ai/zooai/*` images exclusively from the sovereign, S3-backed, IAM-gated `oci.hanzo.ai` registry (banning `ghcr.io` and external third-party container registries for production), authoritative publication of all first-party packages (npm `@zooai/*`/`@hanzo/*`/`@luxfi/*`, PyPI, Go modules, Cargo crates, Helm charts) to the sovereign, S3-backed, IAM-gated `pkg.hanzo.ai` registry (with public registries such as `registry.npmjs.org` and `pypi.org` permitted solely as secondary mirrors), and canonical `zoo.ngo/<repo>` Go vanity import paths resolving to `https://git.hanzo.ai/zooai/<repo>.git` prevents credential sprawl, external registry custody loss, and mutable-tag supply-chain substitution.

## References

- `zap-proto.io/go` (`v1.9.7+`) — Post-Quantum ZAP wire transport and Pure-PQ TLS 1.3 (`MLKEM1024 + ML-DSA-65/87`)
- `hanzo.ai/ha` (`v1.1.3+`) — Unified Quasar HA consensus and epoch-fencing library (`github.com/hanzoai/ha`)
- `github.com/luxfi/zapdb` (`v1.10.7+`) — Native high-throughput embedded KV/log storage engine (`github.com/luxfi/zapdb`)
- `hanzoai/tasks` — Canonical distributed scheduler (`github.com/hanzoai/tasks`)
- `hanzoai/iam` — Native Hanzo IAM `ML-DSA-65` JWT authority (`github.com/hanzoai/iam`)
- [ZIP-0005](./zip-0005-post-quantum-security-for-defi-nfts.md): Post-Quantum Security for DeFi & NFTs
- [ZIP-0014](./zip-0014-zoo-kms-integration-via-lux-kms.md): Zoo KMS Integration via Lux KMS
- [ZIP-0015](./zip-0015-zoo-l2-chain-architecture.md): Zoo Sovereign L1 Chain Architecture
- [ZIP-0043](./zip-0043-joint-multi-client-conformance.md): Joint Multi-Client Conformance
- [ZIP-0419](./zip-0419-proof-of-ai-consensus.md): Proof of AI (PoAI)
- [ZIP-0803](./zip-0803-encrypted-streaming-replication.md): Encrypted Streaming Replication for Zoo Services
- [ZIP-0811](./zip-0811-q-chain-finality-blocks.md): Q-Chain — Quasar Finality Block Standard
- [ZIP-0816](./zip-0816-session-kem.md): Session KEM
- [ZIP-0818](./zip-0818-bridge-pq-only-profile.md): Bridge PQ-Only Profile
- [ZIP-0822](./zip-0822-tri-network-co-validation-poai-and-pq-public-goods.md): Tri-Network Co-Validation, Shared Open AI Mining (PoAI), and Post-Quantum Public-Goods Security
- `HIP-1482`: Quasar Infrastructure HA, Fencing, Dataservice Contracts, and O11y-to-PoAI Compute Receipts ([hips.hanzo.ai](https://hips.hanzo.ai))
- `HIP-1146`: Sandbox — A Lease on Isolated Compute ([hips.hanzo.ai](https://hips.hanzo.ai))
- `LP-0185`: Tri-Network Co-Validation, Shared Open AI Mining (PoAI), and Post-Quantum Public-Goods Security ([lps.lux.network](https://lps.lux.network))
- `LP-0400`: Blockchain-Native Datastore — Quasar-Coordinated OLAP & Unified Coordination Boundary ([lps.lux.network](https://lps.lux.network))
- Research Papers: [papers.zoo.ngo](https://papers.zoo.ngo) · [papers.hanzo.ai](https://papers.hanzo.ai) · [papers.lux.network](https://papers.lux.network)
- NIST FIPS 203 (ML-KEM-1024), NIST FIPS 204 (ML-DSA-65 / ML-DSA-87), NIST FIPS 205 (SLH-DSA)

## Copyright

Copyright and related rights waived via [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
