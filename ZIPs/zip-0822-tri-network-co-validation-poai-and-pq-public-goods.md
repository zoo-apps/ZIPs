---
zip: 0822
title: "Tri-Network Co-Validation, Shared Open AI Mining (PoAI), and Post-Quantum Public-Goods Security"
description: "Canonical Zoo specification mirroring LP-0185, LP-0400, HIP-1482, and HIP-1146: Zoo participation in tri-network co-validation (zood/hanzod/luxd unified single daemon, 9 chains, one Quasar BFT authority), cross-brand desktop auto-discovery, shared open PoAI mining on Zen/Enso/Kai models, and post-quantum (ML-DSA-65) public-goods security inherited from Lux."
author: "Zoo Labs Foundation"
status: Draft
type: Standards Track
category: Core
implementation-go: partial
implementation-rust: partial
implementation-cpp: partial
network: Zoo Network
mirrors: LP-0185
created: 2026-12-17
tags: [co-validation, tri-network, quasar, poai, post-quantum, public-goods, zen, auto-discovery, single-daemon]
requires: [12, 15, 19, 43, 419, 806, 820, 821]
related-lps: [LP-0045, LP-0110, LP-0117, LP-0180, LP-0185, LP-0280, LP-0400, LP-1030, LP-4030, LP-4450, LP-4970, LP-5220, LP-10602]
related-hips: [HIP-1146, HIP-1482, HIP-1484]
---

# ZIP-0822: Tri-Network Co-Validation, Shared Open AI Mining (PoAI), and Post-Quantum Public-Goods Security

## Abstract

ZIP-0822 establishes Zoo Network's canonical specification for participating in the **Tri-Network Co-Validation Mesh** alongside Lux Network (`LP-0185`, `LP-0400`) and Hanzo Network (`HIP-1482`, `HIP-1146`, `HIP-1484`). It binds Zoo (`200200/200201/200202`, `ProfileID = 0x04` `ZOO_STRICT_PQ`) to four cross-ecosystem standards:

1. **Tri-Network Co-Validation over One Shared Quasar BFT Authority**: One unified single-daemon node binary per machine (`zood` with `HANZO_BRAND=zoo`, interchangeable with `hanzod` and `luxd`, `HANZO_CHAIN_MULTI=1`) co-validating all **9 canonical chains** (`{zoo,hanzo,lux}/{mainnet,testnet,devnet}`) under **one shared Quasar BFT consensus authority** (`quorum = 4/5` on a 5-node validator cohort, strict zero duplicate signing identities, and **zero secondary consensus engines** — `etcd :2379`, Keeper `LP-0400`, S3 Quasar master, and native ZAP all terminate at the node boundary on one Quasar log).
2. **Unified Single-Daemon Auto-Discovery & Tri-Brand Desktop/App Contract**: Because `zood`, `hanzod`, and `luxd` are brand-aliased builds of the exact same unified node binary sharing `:3690` (control/engine API), `:19630` (multi-chain RPC), and `:19640–19648` (9-chain Quasar mesh), **Zoo App** ([ZIP-0806](./zip-0806-zoo-ai-desktop.md)), Hanzo App, Lux App, and CLIs MUST probe for an already-installed or running daemon of ANY brand and attach to it — NEVER spawning a duplicate daemon or duplicate validator.
3. **Shared Open AI Mining (PoAI) on Open Models**: Zoo validators, desktops, and isolated microVM sandboxes (`HIP-1146`) mine Proof of AI ([ZIP-0419](./zip-0419-proof-of-ai-consensus.md), `LP-5220`) over shared open model families (**Zen**, **Enso**, **Kai**), emitting unified `ML-DSA-65` fleet compute receipts (`HIP-1482`) settled idempotently through the canonical `AIComputeRegistry`.
4. **Post-Quantum (PQ) Public-Goods Security Inherited from Lux**: Zoo inherits **ML-DSA-65** (FIPS 204 / Pulsar threshold `ML-DSA-65` `LP-4450`, Aurora `LP-4900`, Polaris `LP-4910`, Q-Security `LP-4030`) and Quasar ⅔-stake finality from Lux while channeling validator conservation splits ([ZIP-0019](./zip-0019-validator-rewards-conservation-split.md)) and PoAI public-goods emissions into open-source AI research, open model weights, and wildlife conservation.

## Motivation

Zoo Labs Foundation is a 501(c)(3) open AI research and conservation organization. Maintaining an isolated validator stack, separate secondary consensus engines, and a separate desktop background daemon independent of Lux and Hanzo would waste compute, fragment post-quantum security, and degrade user experience whenever a contributor runs Zoo App alongside Hanzo App or Lux App. Co-validating all three networks inside one unified daemon over Lux's shared Quasar PQ finality authority lets every Zoo node simultaneously secure Zoo, Hanzo, and Lux, share one local private AI engine across all apps, and direct more of the network's security budget toward open science and conservation.

## Specification

The key words MUST, MUST NOT, REQUIRED, SHALL, SHALL NOT, SHOULD, SHOULD NOT, RECOMMENDED, MAY, and OPTIONAL in this document are to be interpreted as in RFC 2119.

### 1. Zoo Tri-Network Co-Validation (`zood` / `HANZO_BRAND=zoo`)

Conforming Zoo nodes run the unified single-daemon node binary aliased as `zood` (`HANZO_BRAND=zoo`, `HANZO_CHAIN_MULTI=1`, or `--networks all` per [ZIP-0043](./zip-0043-joint-multi-client-conformance.md) and [ZIP-0821](./zip-0821-multi-client-protocol-interoperability-vm-abi-and-conformance.md)):

| Co-Validated Network | Mainnet Chain ID | Testnet Chain ID | Devnet Chain ID | Mainnet PQ Profile |
|---|---:|---:|---:|---|
| **Zoo** (`zoo`) | `200200` | `200201` | `200202` | `0x04` (`ZOO_STRICT_PQ`, locked) |
| **Hanzo** (`hanzo`) | `36963` | `36962` | `36964` | `0x05` (`HANZO_STRICT_PQ`, locked) |
| **Lux** (`lux`) | `96369` | `96368` | `96367` | `0x01` (`LUX_STRICT_PQ`, locked) |

Normative co-validation rules:

1. **One Daemon Per Host**: Each physical host runs strictly one unified node binary (`zood`, `hanzod`, or `luxd`). Co-validation happens inside that single process across isolated per-chain storage trees (`<data-dir>/<family>/<environment>/`) and domain-separated validator signing handles (`zoo/<env>/validator/v1`, `hanzo/<env>/validator/v1`, `lux/<env>/validator/v1`).
2. **One Shared Quasar BFT Authority**: A 5-node validator cohort enforces **`quorum = 4/5`** ($\alpha = 4$, strict $> 2/3$ cumulative stake per `LP-0110`) with **strict zero duplicate signing identities**. Any node attempting to start with a duplicated NodeID or signing key MUST fail closed before signing any `LUX/chain/vote/v2` preimage (`LP-0117`).
3. **Zero Secondary Consensus Engines**: All infrastructure coordination wire adapters — **etcd v3 (`:2379`)**, **Keeper (`LP-0400`)**, **S3 Quasar master (`hanzoai/s3`)**, and **native ZAP** — MUST terminate at the unified node boundary onto the single shared Quasar log (`HIP-1482`, `LP-0400`, `LP-0185`). Secondary consensus engines (**Raft**, **NuRaft**, **Redis Sentinel**, standalone etcd clusters, standalone Keeper ensembles) MUST NOT be deployed alongside Quasar.

### 2. Unified Single-Daemon Auto-Discovery & Tri-Brand Desktop/App Contract

`zood`, `hanzod`, and `luxd` are brand-aliased builds of the identical unified node binary sharing:

- **`:3690`** — Control and local private AI engine API (`GET /health`, `/v1/*`)
- **`:19630`** — Multi-chain JSON-RPC multiplexer (`/v1/chain/<slug>/rpc`, `LP-0280`)
- **`:19640–19648`** — 9-chain Quasar ZAP mesh (`NODE_PQ_HANDSHAKE_V1`, `LP-10602`)

**Zoo App** ([ZIP-0806](./zip-0806-zoo-ai-desktop.md)) and Zoo CLIs MUST implement the following **attach-before-spawn** contract identical to Hanzo App and Lux App (`LP-0185` §3):

1. **Live Control Probe First**: Probe `GET http://127.0.0.1:3690/health`. If any brand (`hanzod` | `luxd` | `zood`) responds healthy, Zoo App MUST attach to that running daemon and MUST NOT launch a second daemon or validator.
2. **Platform Service Registry Check Second**: If `:3690/health` is unreachable, inspect the OS service registry across all three brands before installing or starting a new service:
   - **macOS (`launchd`)**: `ai.hanzo.hanzod`, `network.lux.luxd`, `ai.zoo.zood`
   - **Linux (`systemd`)**: `hanzo.service`, `lux.service`, `zoo.service`
   If any registered brand service already exists on the host, start and attach to it rather than registering a competing service.
3. **One Primary Menu-Bar / System-Tray Node Per Machine**: Exactly one primary menu-bar / system-tray node runs per machine (reflecting the user's chosen primary network brand — e.g. Zoo, Hanzo, or Lux) while co-validating all three networks underneath.
4. **Shared Local Private AI Engine & Peer-Mesh Models**: The single daemon's embedded/managed local private AI engine and peer-mesh models (**Zen**, **Enso**, **Kai**) are seamlessly accessible to Zoo App, Hanzo App, Lux App, local MCP tooling, and connected companion devices without duplicating weights or processes.

### 3. Shared Open AI Mining (PoAI) & Unified Fleet Compute Receipts

Zoo nodes participate directly in **Shared Open AI Mining (PoAI)** ([ZIP-0419](./zip-0419-proof-of-ai-consensus.md), `LP-5220`, `HIP-1482`):

1. **Open Model Families**: Local desktop nodes, GPU servers, and isolated microVM sandboxes (`HIP-1146`) serve and mine verifiable open models across **Zen**, **Enso**, and **Kai**, pinned by measured quantized weight roots (`modelSpecHash`).
2. **Unified Fleet Compute Receipts**: Every attested inference, embedding, training, or contribution workload emits a canonical **`ML-DSA-65`** compute receipt (`HIP-1482`) aggregated into Merkle epoch commitments, verified via exact integer Freivalds-over-`F_p` (`p = 2^61 - 1`, [ZIP-0419](./zip-0419-proof-of-ai-consensus.md) / `LP-5220`), and settled idempotently through the single `AIComputeRegistry` (`luxfi/standard` `contracts/ai/`) so work cannot be double-minted across Zoo, Hanzo, and Lux.
3. **Open Release Pipeline**: Reference Zoo/tri-network node artifacts, microVM images (`HIP-1146`), and open model serving packages are built reproducibly through **Hanzo Factory**.

### 4. Post-Quantum (PQ) Public-Goods Security via Lux

Zoo inherits its post-quantum finality and transport security directly from Lux (`LP-0185`, `LP-4030`, `LP-4450`, `LP-4900`, `LP-4910`):

- **Strict-PQ Mainnet Lock**: `zoo-mainnet` (`200200`) enforces `ProfileID = 0x04` (`ZOO_STRICT_PQ`, [ZIP-0820](./zip-0820-contract-auth-via-zchain-proof.md), `LP-4970`) with `ML-DSA-65` / Pulsar threshold finality and `NODE_PQ_HANDSHAKE_V1` transport encryption — zero classical fallback.
- **Unified Production Alignment ([ZIP-0823](./zip-0823-unified-pq-quasar-ha-zapdb-and-production-standard.md))**: All Zoo production services co-validated under ZIP-0822 bind to [ZIP-0823](./zip-0823-unified-pq-quasar-ha-zapdb-and-production-standard.md): Two-Tier PQ cryptography (Pure-PQ `TLS 1.3 + MLKEM1024 + ML-DSA-65/87` internal via `zap-proto.io/go@v1.9.7+` and `hanzo.ai/ha@v1.1.3+`, banning `P-256`/ECDSA/RSA/X25519-only/`TLS 1.2`; `TLS 1.3 + X25519MLKEM768` at public edge), native `github.com/luxfi/zapdb@v1.10.7+` replacing `bbolt` (verified M1 Max receipts: `2,033×` faster `WriteTx`, `2.04 ms` Pure-PQ mTLS, `3.43 ms` certified failover), native Hanzo IAM `ML-DSA-65` JWTs, digest-pinned multi-arch single workloads, `hanzoai/tasks` scheduling, and `kata-clh` microVM isolation for untrusted compute and builds.
- **Public-Goods Funding Alignment**: Co-validation unites Lux's PQ consensus security with Zoo's 501(c)(3) public-goods mandate ([ZIP-0019](./zip-0019-validator-rewards-conservation-split.md)), directing ecosystem validator splits and PoAI public-goods allocations to open-source cryptography, open model research (**Zen**, **Enso**, **Kai**), and decentralized wildlife conservation science.

### 5. Verified Reference Fleet Evidence (`2026-12-17 UTC`)

The tri-network single-Quasar stack specified here and in `LP-0185` / `LP-0400` / `HIP-1482` has been validated on the upgraded **`v0.6.6` 5-node heterogeneous ARM64/x86_64/Apple Silicon reference fleet** (`dgx`, `evo`, `van`, `isis`, `ra`; sanitized, zero internal addresses):

- **5-Node Quasar Consensus Authority (`v0.6.6`)**: **`quorum = 4/5` (`ML-DSA-65`)** with **`36/36` active peer mesh links** across all 9 co-validated chains, 1 daemon per host, zero duplicate signers, and **100% height parity** across all 5 validators (`zoo/mainnet` `841`, `lux/mainnet` `1,082,822`, `hanzo/testnet` `121`; **`600/600` zero-error `:19630` EVM RPCs**, LAN `5.23–16.61 ms` p50, remote Apple Silicon `28.04–64.31 ms` p50).
- **Live `4/5` `ML-DSA-65` Quorum Convergence**: Retry-to-finality **`402.62 ms` p50** (`912.58 ms` p95) on `zoo/mainnet`, **`147.53 ms` p50** (`598.61 ms` p95) on `zoo/testnet`, **`265.74 ms` p50** on `lux/mainnet`, and **`387.42 ms` p50** on `hanzo/testnet` (60 s heartbeat cadence).
- **Native Explorer, AMM Subgraph, DEX & Bridge**: Cluster-local (`20/20` HTTP 200) Explorer `v1.5.59` (9 chains) `/health` **`3.89 ms`** p50, Zoo stats **`37.40 ms`** p50 (public HTTPS `203.9–215.7 ms`), in-process GraphQL AMM subgraph **`zoo/amm` `6.65 ms` p50** and **`cchain/amm` `3.19–10.32 ms` p50** (public HTTPS `110–125 ms`), DEX `trade` **`3.54 ms`** p50, and `lux-bridge` `/api/tokens` **`4.58 ms`** p50.
- **Shared Local AI Engine (`hanzo-engine` / `kai-2` / `zen7`)**: `dgx` CUDA `kai-2` guard **`2.57 ms` p50 / `3.97 ms` p95**, `zen7` streaming TTFT **`377.56 ms` p50** (`7.24 tok/s` p50 under live shared load), and `api.hanzo.ai/v1/models` **568 models** (`125.48 ms` p50; external synthetic qualify **`19/19` PASS** at `09:45:41Z`).
- **BFT-4 Fenced S3 Quasar Master & MicroVM Benchmarks**: **`41.26 ms/op`** verified write fencing (`hanzoai/s3#79`), **`960.1 MB/s`** NVMe / **`1,271.3 MB/s`** tmpfs 8 MiB PUT (`#77`), `0.0047–0.0073` core idle (`#76`); `hanzo-vm 2.1.0` (`#8/#9`) ARM64 cold `177.6 ms` / pause-resume `0.77 ms`, x86_64 cold `250.4 ms` / memory restore `38.9 ms`, fenced S3 restore `27.1 ms`.
- **LP-0400 Keeper Wire Server over Quasar BFT**: **`24/24 ha::tests` PASS** and **`8/8` live shadow `ReplicatedMergeTree` qualification PASS** (`hanzoai/node#121`, zero NuRaft / zero ClickHouse Keeper).
- **Explicit Held Production Cutovers**: Live S3 Quasar master writer cutover (`010`) is **HELD** pending backup + reconciliation; live Datastore `<keeper_server>` cutover is **HELD** (`hanzo-inc/universe#495`/`#496`); `SANDBOX_KATA_FC` is **HELD OFF** in prod Cloud; full-node SQL/KV HA failover qualification is **IN PROGRESS**.

## Security Considerations

- **No Duplicate Validators**: Enforcing cross-brand auto-discovery (§2) prevents Zoo App, Hanzo App, and Lux App from launching competing daemons or duplicate signing keys on a single host.
- **Strict Domain Separation**: Zoo finality votes, PoAI compute receipts, and P2P handshakes bind `zoo`'s `chainIdDigest` and `ProfileID = 0x04` (`ZOO_STRICT_PQ`), rejecting cross-chain replay from Lux (`96369`) or Hanzo (`36963`).
- **Fail-Closed Fencing**: Terminating `etcd :2379`, Keeper (`LP-0400`), and S3 Quasar master writes on one Quasar log eliminates split-brain across Raft/Sentinel boundaries (`HIP-1482`).

## References

- `LP-0185`: Tri-Network Co-Validation, Shared Open AI Mining (PoAI), and Post-Quantum Public-Goods Security (`luxfi/lps`)
- `LP-0400`: Blockchain-Native Datastore — Quasar-Coordinated OLAP & Unified Coordination Boundary (`luxfi/lps`)
- `LP-5220`: Proof of AI (`luxfi/lps`)
- `HIP-1482`: Quasar Infrastructure HA, Fencing, Dataservice Contracts, and O11y-to-PoAI Compute Receipts (`hanzoai/hips`)
- `HIP-1146`: Sandbox — A Lease on Isolated Compute (`hanzoai/hips`)
- [ZIP-0015](./zip-0015-zoo-l2-chain-architecture.md): Zoo Sovereign L1 Chain Architecture
- [ZIP-0019](./zip-0019-validator-rewards-conservation-split.md): Validator Rewards Conservation Split
- [ZIP-0043](./zip-0043-joint-multi-client-conformance.md): Joint Multi-Client Conformance
- [ZIP-0419](./zip-0419-proof-of-ai-consensus.md): Proof of AI (PoAI)
- [ZIP-0806](./zip-0806-zoo-ai-desktop.md): Zoo AI Desktop
- [ZIP-0821](./zip-0821-multi-client-protocol-interoperability-vm-abi-and-conformance.md): Multi-Client Protocol Interoperability, VM ABI, and Conformance
- [ZIP-0823](./zip-0823-unified-pq-quasar-ha-zapdb-and-production-standard.md): Unified Post-Quantum Transport, Quasar HA, ZapDB Storage, and Production Workload Standard

## Copyright

Copyright and related rights waived via [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
