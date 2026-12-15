---
zip: 0821
title: "Multi-Client Protocol Interoperability, VM ABI, and Conformance — Zoo mirror of HIP-1484"
description: "Zoo-side mirror of Hanzo HIP-1484 and Lux LP-0180. Pins Zoo mainnet/testnet/devnet chain IDs (200200/200201/200202), genesis artifact digests, ZOO_STRICT_PQ domain separators, CLI isolation, SNAP1 portable snapshots, and the 9 Zoo cells of the 27-cell Go/Rust/C++ conformance matrix."
author: "Zoo Labs Foundation"
status: Draft
type: Standards Track
category: Core
implementation-go: partial
implementation-rust: partial
implementation-cpp: partial
network: Zoo Network
mirrors: HIP-1484
created: 2026-12-15
tags: [interop, multi-client, vm-abi, wasm, conformance, mirror, hip-1484, lp-0180]
requires: [12, 15, 17, 804, 811, 820]
related-lps: [LP-0110, LP-0117, LP-0130, LP-0180, LP-0260]
related-hips: [HIP-1484]
---

# ZIP-0821: Multi-Client Protocol Interoperability, VM ABI, and Conformance

## Abstract

ZIP-0821 mirrors Hanzo `HIP-1484` and aligns with Lux `LP-0180` for Zoo Network. The full wire formats, `hanzo_vm_abi_v1` C ABI, `hanzo_vm_wasm_v1` deterministic WebAssembly VM interface, `SNAP1` cross-client snapshot header, anti-equivocation validator migration protocol, machine-readable JSON Schemas (`schemas/genesis-networks.schema.json`, `schemas/genesis-networks.json`), and normative test vectors (`schemas/multi-client-vectors.json`) live normatively in `hanzoai/hips` under `HIP-1484`. This mirror pins Zoo-specific network identifiers, genesis digests, domain separators, CLI flags, and the nine Zoo conformance cells (`cell-07`..`cell-09`, `cell-16`..`cell-18`, `cell-25`..`cell-27`).

## Motivation

Zoo operates as an anchored L2 chain on the Lux primary network (`ZIP-0015`) with a defined L1 graduation path (`ZIP-0804`) and strict post-quantum contract authentication (`ZIP-0820`). Running Go (`zood`), Rust (`zood-rs`), and C++ (`zood-cpp`) Zoo nodes interchangeably — both today as anchored L2 executors and upon L1 graduation — requires identical genesis bindings, Zoo-scoped domain separators, deterministic VM execution, portable snapshots, and zero-double-sign migration rules shared with Lux and Hanzo.

## Specification

The key words MUST, MUST NOT, REQUIRED, SHALL, SHALL NOT, SHOULD, SHOULD NOT, RECOMMENDED, MAY, and OPTIONAL in this document are to be interpreted as in RFC 2119.

### 1. Zoo Network Bindings (9-Environment Registry Slice)

Conforming Go (`zood`), Rust (`zood-rs`), and C++ (`zood-cpp`) Zoo nodes MUST pin the exact identifiers, `zooai/universe` genesis artifact digests, disjoint default ports, and `SHA3-256` domain bindings published in `HIP-1484` (`schemas/genesis-networks.json`):

| ID | Topology | Lux Primary Net ID | Logical Net ID / EVM Chain ID (`CAIP-2`) | Security / Cert Profile | Ports (RPC / P2P / ZAP / Metrics) | Genesis `SHA3-256` (prefix) | `chainIdDigest` (prefix) |
|---|---|---:|---:|---|---|---|---|
| `zoo-mainnet` | `anchored-l2` | `1` | `200200` (`eip155:200200`) | `ZOO_STRICT_PQ` (`0x04`) / `aurora` | `9830 / 9831 / 9832 / 9833` | `0xda437997057a3116...` | `0x48bce6d1333e6749...` |
| `zoo-testnet` | `anchored-l2` | `2` | `200201` (`eip155:200201`) | `ZOO_STRICT_PQ` (`0x04`) / `aurora` | `9840 / 9841 / 9842 / 9843` | `0x183ea0332bb4eb85...` | `0x6ecc0b2679713bfc...` |
| `zoo-devnet` | `anchored-l2` | `3` | `200202` (`eip155:200202`) | `ZOO_STRICT_PQ` (`0x04`) / `pulsar` | `9850 / 9851 / 9852 / 9853` | `0x9713b5659000643c...` | `0xe4fc3e3ed0fe0c6c...` |

Zoo does NOT use Lux C-Chain (`96369`); Zoo runs its own EVM at `200200` (mainnet), `200201` (testnet), and `200202` (devnet). Upon sovereign L1 graduation (`ZIP-0804`), Zoo retains the identical `logicalNetworkId == evmChainId` values (`200200/200201/200202`) and transitions `topology` from `anchored-l2` to `sovereign-l1` without changing signing domain derivations.

### 2. Zoo Domain Separation and Replay Protection

All Zoo runtimes MUST enforce the `HIP-1484` null-delimited SHA3-256 domain separators bound to `family = "zoo"`, `environment`, `logicalNetworkId`, `evmChainId`, and `genesis.sha3_256`:

- **Consensus finality votes**: 226-byte `LP-0117` `LUX/chain/vote/v2` preimage bound to Zoo's `chainIdDigest` (normative vector in `HIP-1484` `finalityVoteVectors[2]`).
- **PoAI / cross-chain records**: Records targeting Hanzo (`36963`) or Lux (`96369`) MUST be rejected on Zoo (`200200/200201/200202`) with `ERR_DEST_CHAIN_MISMATCH`.
- **P2P handshakes and migration leases**: Devnet or testnet handshakes and migration leases MUST be rejected on `zoo-mainnet` (`ERR_NETWORK_DOMAIN_MISMATCH`, `ERR_MIGRATION_DOMAIN_MISMATCH`).
- **Strict-PQ authentication**: Zoo nodes MUST enforce `ProfileZooStrictPQ` (`0x04`, `ZIP-0820`) with `ML-DSA-65` / `ML-DSA-87` / `SLH-DSA` verification and no classical fallback.

### 3. Unified CLI, VM ABI, and Determinism Parity

1. **CLI Contract**: Zoo binaries MUST accept `<daemon> run --network zoo --environment <mainnet|testnet|devnet>` and `<daemon> run --networks all` with isolated storage under `<data-dir>/zoo/<environment>/` and disjoint ports (`9830..9853`).
2. **VM Plugins and Determinism**: Zoo hosts MUST implement `hanzo_vm_abi_v1` (`HVM1` 24-byte header + ZAP payload) and `hanzo_vm_wasm_v1` (WebAssembly Core 2.0 Deterministic Subset, `maxFuelPerBlock = 50,000,000`) and forbid IEEE-754 floats, storage-engine-internal key leakage, and language-specific serializers in consensus paths.
3. **Portable Snapshots and Zero-Double-Sign Migration**: Zoo nodes MUST export and import `SNAP1` snapshots interchangeably across Go, Rust, and C++ (normative vector `snapshotParityVectors[2]`) and enforce `fsync`-persisted high-water marks and monotonic fencing epochs during any validator runtime swap (normative vector `migrate-zoo-testnet-cpp-to-go` and `reject-height-regression-after-snapshot-restore`).

### 4. Zoo Slice of the 27-Cell Conformance Matrix

Zoo releases qualify when all nine Zoo cells (`cell-07`, `cell-08`, `cell-09` for Go; `cell-16`, `cell-17`, `cell-18` for Rust; `cell-25`, `cell-26`, `cell-27` for C++) pass all six `HIP-1484` gates and both `mixed-bft-4` and `mixed-bft-7` heterogeneous consensus fault drills.

## Security Considerations

Pinning Zoo's `ZOO_STRICT_PQ` (`0x04`) profile alongside null-delimited SHA3-256 domain separators prevents cross-chain replay from Lux or Hanzo networks, protects Zoo L2/L1 executors from state-root divergence across Go, Rust, and C++, and guarantees zero slashable equivocation during validator runtime migrations.

## References

- `HIP-1484`: Joint Multi-Client Protocol Interoperability, VM ABI, and Conformance (`hanzoai/hips`, normative JSON Schemas and test vectors)
- `LP-0180`: Multi-Client Protocol Interoperability, VM ABI, and Conformance (`luxfi/lps`)
- `ZIP-0012`: LP Integration — Chain-Agnostic AI Standards
- `ZIP-0015`: Zoo L2 Chain Architecture
- `ZIP-0804`: Zoo L1 Graduation
- `ZIP-0820`: Contract Auth via Z-Chain Proof
