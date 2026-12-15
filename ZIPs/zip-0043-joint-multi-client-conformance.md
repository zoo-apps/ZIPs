---
zip: 43
title: "Joint Multi-Client Conformance"
description: "Thin adoption pointer binding Zoo Sovereign L1 (200200/200201/200202, ProfileID 0x04) to LP-0045, LP-3602, LP-0280, and LP-1030 (networks.v1.json) across Go (luxd), Rust (hanzod), and C++ (zood)"
author: "Zoo Labs Foundation"
status: Draft
implementation-go: partial
implementation-rust: partial
implementation-cpp: partial
type: "Standards Track"
category: "Core"
created: 2026-12-15
adopts: [LP-0045, LP-3602, LP-0280, LP-1030]
requires: [15]
related-lps: [LP-0045, LP-0110, LP-0280, LP-1030, LP-3602, LP-4970, LP-10600, LP-10602, LP-10603]
related-hips: [HIP-1482, HIP-1483]
---

# ZIP-0043: Joint Multi-Client Conformance

## Abstract

This proposal is a thin adoption pointer binding the Zoo Sovereign L1 network
(`200200` mainnet, `200201` testnet, `200202` devnet; `ProfileID = 0x04`
`ZOO_STRICT_PQ`) to the single normative joint multi-client conformance
specifications maintained in `luxfi/LPs`:

- **LP-0045** (Joint Multi-Client Conformance Standard — 27-target matrix across Go `luxd`, Rust `hanzod`, and C++ `zood`, mixed-client BFT quorum qualification, Plane A/B isolation, and unified CLI target contract)
- **LP-3602** (Canonical VM Plugin ABI and Deterministic WASM Execution)
- **LP-0280** (Canonical Node RPC Conformance Standard — `/v1/chain/<slug>/rpc`)
- **LP-1030** (Genesis Canonical Shape & `registries/networks.v1.json`)

Protocol wire prose is never duplicated here; `luxfi/LPs` is the single
normative home.

## Specification

### 1. Adopted Normative Specifications

Every client binary (`luxd`, `hanzod`, `zood`) targeting Zoo MUST satisfy
`LP-0045`, `LP-3602`, `LP-0280`, `LP-1030`, `LP-10600`, `LP-10602`, and
`LP-10603` verbatim.

### 2. Zoo Environment Bindings (`registries/networks.v1.json`)

| Environment | Lux `networkID` | EVM `chainId` | Profile ID | Validator Signing Domain | Authoritative Genesis Home | Canonical RPC Path |
|---|---:|---:|---|---|---|---|
| `mainnet` | `1` | `200200` (`0x30e08`) | `0x04` (`ZOO_STRICT_PQ`, locked) | `zoo/mainnet/validator/v1` | `zooai/universe` (`configs/genesis/mainnet/genesis.json`) | `/v1/chain/zoo/rpc` |
| `testnet` | `2` | `200201` (`0x30e09`) | `0x04` (permissive override `0x02`) | `zoo/testnet/validator/v1` | `zooai/universe` (`configs/genesis/testnet/genesis.json`) | `/v1/chain/zoo-testnet/rpc` |
| `devnet` | `3` | `200202` (`0x30e0a`) | `0x04` (permissive override `0x02`) | `zoo/devnet/validator/v1` | `zooai/universe` (`configs/genesis/devnet/genesis.json`) | `/v1/chain/zoo-devnet/rpc` |

### 3. Zoo-Specific Invariants

1. **Strict-PQ Profile Lock (`0x04`)**: Zoo mainnet MUST enforce
   `ProfileID = 0x04` (`ZOO_STRICT_PQ`, `LP-4970`) and fail closed if a
   permissive (`0x02`) or classical profile is configured.
2. **Sovereign L1 Status**: Per `LP-0110`, `LP-1030`, and updated
   [ZIP-0015](./zip-0015-zoo-l2-chain-architecture.md), Zoo runs as a
   **sovereign L1** under Quasar consensus with an independent validator set
   (minimum $n = 4$ independent failure domains for $Q_{\text{BFT}} = 3/4$),
   strictly isolated from Plane A infrastructure HA (`HIP-1482`).
3. **Unified CLI Target Contract (`LP-0045`)**: `luxd`, `hanzod`, and `zood`
   MUST support `--network zoo --environment <mainnet|testnet|devnet>` and
   `--networks all --environment <mainnet|testnet|devnet>`.

## References

- [LP-0045: Joint Multi-Client Conformance Standard](https://lps.lux.network/lp-0045)
- [LP-0280: Canonical Node RPC Conformance Standard](https://lps.lux.network/lp-0280)
- [LP-1030: Genesis Canonical Shape](https://lps.lux.network/lp-1030)
- [LP-3602: Canonical VM Plugin ABI and Deterministic WASM Execution](https://lps.lux.network/lp-3602)
- [ZIP-0015: Zoo Chain Architecture](./zip-0015-zoo-l2-chain-architecture.md)
- [HIP-1483: Joint Multi-Client Conformance](https://hips.hanzo.ai/hip-1483)

## Copyright

Copyright and related rights waived via [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
