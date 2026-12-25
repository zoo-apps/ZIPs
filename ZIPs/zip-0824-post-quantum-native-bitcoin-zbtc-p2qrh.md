---
zip: 0824
title: "Post-Quantum Native Bitcoin (BIP-360 P2QRH) for ZBTC and qBTC"
description: "Zoo-side mirror of LP-4975 and HIP-1487. Defines BIP-360 P2QRH witness v3 addresses, key-pathless Pulsar ML-DSA and Magnetar SLH-DSA custody, and strict-PQ bridge validation for ZBTC and qBTC."
author: "Zoo Labs Foundation"
status: Draft
type: Standards Track
category: Core
network: Zoo Network
mirrors: HIP-1487
created: 2026-12-17
tags: [pq, bitcoin, bip-360, p2qrh, pulsar, magnetar, zbtc, mirror, hip-1487]
requires: [808, 818, 819]
related-lps: [LP-4450, LP-4540, LP-4970, LP-4975]
related-hips: [HIP-0103, HIP-1487]
---
# ZIP-0824: Post-Quantum Native Bitcoin (BIP-360 P2QRH) for ZBTC and qBTC

## Abstract

ZIP-0824 mirrors Lux **LP-4975** and Hanzo **HIP-1487** into Zoo Network for
post-quantum native Bitcoin custody and bridging (`ZBTC` and `qBTC`). Strict
post-quantum security is the **unconditional default** across devnet, testnet,
and mainnet: all native Zoo PQ-BTC custody addresses use **BIP-360
Pay-to-Quantum-Resistant-Hash (P2QRH)** Bech32m witness version 3 (`bc1r...`,
`tb1r...`, `bcrt1r...`) with **zero** classical secp256k1 or Schnorr key-path
spend, verified exclusively via **Pulsar** (threshold FIPS 204 ML-DSA-65 /
ML-DSA-87) and **Magnetar** (FIPS 205 SLH-DSA-SHAKE-192s / 192f / 256s).

Hybrid classical+PQ combiners (such as X-Wing / X25519) and classical Bitcoin
scripts (P2TR, P2WPKH, P2WSH, P2PKH, P2SH) are unconditionally rejected on
native Zoo PQ-BTC paths.

## Zoo-Specific Bindings

- **Supported strict-PQ assets:** `ZBTC` (`contracts/contracts/zoo/ZBTC.sol`),
  `qBTC`, and `LBTC` across the shared `luxfi/bridge` strict-PQ validator
  (`internal/pqbtc/bridge_policy.go`).
- **Unconditional PQ default vs. external Bitcoin L1 edge:**
  - Zoo/Lux/Hanzo native `ZBTC` / `qBTC` / `LBTC` custody, deposit validation,
    mint attestation, and burn release execute 100% post-quantum by default
    (no profile switch or classical downgrade).
  - External Bitcoin mainnet L1 swap-ins prior to Bitcoin L1 BIP-360 softfork
    activation preserve classical Taproot/SegWit MPC custody (via `mpcd`
    CGGMP21/FROST) strictly at the external Bitcoin L1 edge, entering through
    the explicit opt-in `ExternalL1IngressSettlement` adapter and settling into
    100% PQ native `ZBTC` / `qBTC` / `LBTC` attested by Pulsar / Magnetar.
- **High-value custody floor:** Mint/burn attestations above `1_000_000_000` sat
  (10 BTC default) REQUIRE Category 5 `SchemePulsarMLDSA87 (0x53)` or
  `SchemeMagnetarSLHDSA256s (0x63)` (aligning with ZIP-0819).
- **Dual-leaf PQ cold vault:** Zoo treasury vaults MAY commit a 2-leaf P2QRH
  Merkle tree combining a threshold Pulsar ML-DSA-65 active leaf with a
  hash-based Magnetar SLH-DSA cold recovery leaf (`DerivePQBTCRecoveryAddress`),
  retaining zero elliptic-curve assumptions.

## Reference Implementation

Shared canonical Go implementation in `luxfi/bridge`:
- `internal/pqbtc` — BIP-360 P2QRH Bech32m encoding, ScriptPubKey, Merkle
  control block, deterministic PQ sighash, Pulsar/Magnetar sign & verify, and
  bridge deposit/mint/burn validation.
- `internal/mchain/btc_pq_address.go` — PQ Bitcoin address derivation.
- `internal/txassembler/btc_pq.go` — Strict-PQ `PQBTCAssembler`.

## References

- LP-4975 (Lux Post-Quantum Native Bitcoin Support — BIP-360 P2QRH)
- HIP-1487 (Hanzo Post-Quantum Native Bitcoin Custody and BIP-360 Profile)
- ZIP-0818 (Bridge PQ-Only Profile), ZIP-0819 (Governance Upgrade Keys)
- BIP-360, BIP-350, NIST FIPS 204, NIST FIPS 205

## Copyright

Copyright and related rights waived via CC0.
