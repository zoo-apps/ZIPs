---
zip: 607
hip: "0312"
title: "Decentralized AI Improvement NFTs, Human Expert Curation, and Three-Chamber DAO Governance"
description: "Joint Zoo/Hanzo standard for decentralized AI improvement NFTs (RftDiscoveryNFT, SkillDeltaNFT, PleBankNFT), soulbound Human Domain Expert Guilds, and Three-Chamber DAO governance with 48-hour optimistic challenge and Shapley retention vesting."
author: "Antje Worring (CEO, Hanzo AI, Inc.), Zach Kelling (Founding CTO, Hanzo AI, Inc.), Zoo Labs Foundation & Hanzo AI Research"
status: Draft
type: Standards Track
category: Research
created: 2026-12-25
tags: [dao, governance, ai-nfts, expert-guilds, shapley, ml-dsa-65, desci]
requires: [0, 5, 6, 7, 17, 600, 603, 604, 606, 701, 702]
---

# ZIP-607: Decentralized AI Improvement NFTs, Human Expert Curation, and Three-Chamber DAO Governance

> **Joint Standards Alignment**
> - **Canonical Companion Specification:** `HIP-0312` (Hanzo Improvement Proposal) · `ZIP-0607` (Zoo Improvement Proposal)
> - **Executive Leadership:** **Antje Worring** (CEO, Hanzo AI, Inc., `https://www.linkedin.com/in/antje-worring/`) · **Zach Kelling** (Founding CTO, Hanzo AI, Inc., `https://www.linkedin.com/in/zeekay/`)
> - **Canonical Corporate Entity:** Hanzo AI, Inc. · San Francisco, CA (`https://hanzo.ai`)
> - **Open Research Governance:** Zoo Labs Foundation (`https://zips.zoo.ngo`)

---

## Abstract

This Zoo Improvement Proposal (**ZIP-0607**), co-authored with **HIP-0312**, extends Zoo's user-owned AI model NFTs (ZIP-0006), BitDelta + DeltaSoup composition (ZIP-0007), Research DAO Governance (ZIP-0603), Decentralized Peer Review (ZIP-0604), and Reproducibility Attestation (ZIP-0606) into a unified, post-quantum-verified protocol for decentralized AI improvement. Off-chain model artifacts—reasoning traces, orthogonal specialist deltas, `.plebank` / `.hmem` zero-VRAM knowledge banks, and curated scientific datasets—are content-addressed by `SHA-256` and `BLAKE3`, while compact `< 500 B` proofs verified via the native NIST FIPS 204 **ML-DSA-65** precompile (`0x0000000000000000000000000000000000012202`) govern NFT minting, epoch merges, and royalty distribution across the `Zen 1 -> Zen 8 -> Epoch N` lineage.

---

## Motivation

Zoo Labs Foundation coordinates open scientific and AI research across independent researchers, academic labs, and community compute nodes. Scaling collaborative frontier model improvement requires solving four coupled problems:

1. **Verifiable Attribution & Perpetual Upside:** Contributors who discover frontier reasoning trajectories, train zero-interference specialist deltas, or curate high-value `.plebank` knowledge banks need permanent on-chain provenance and `ERC-2981` royalties.
2. **Protection Against Governance Capture:** Token voting alone (Chamber 1) cannot guarantee scientific validity or safety. Cryptographic evaluation invariants (Chamber 3) and soulbound domain expert review (Chamber 2) must act as unbypassable constitutional checks.
3. **Sustainable Blind Evaluation Creation:** Domain scientists and engineers must be compensated directly for authoring sealed, high-discriminative-power weekly evaluation families and conducting dual-blind peer spot-checks.
4. **Defense Against Spam, Sybils, Contamination & Transient Spikes:** Open submission funnels require bonded pre-screening, first-to-commit deduplication, Shapley leave-one-out ablation (`hanzo model soup`), canary-trap slashing, 48-hour optimistic challenges, and 3-tranche Day 0 / Day 7 / Day 30 retention vesting.

---

## Specification

### 1. Five On-Chain AI Improvement Primitives

ZIP-0607 adopts the five normative primitives defined in `HIP-0312` using ZRC-721 (ZIP-0701), ZRC-1155 (ZIP-0702), and `ERC-2981` royalty standards:

1. **`RftDiscoveryNFT` (`ERC-721` + `ERC-1155`):** Verified reasoning trajectories solving frontier `p0` / `p1-p3` bounties with `0%` contamination.
2. **`SkillDeltaNFT` (`ERC-721` + `ERC-2981`):** Hot-mountable `BitDelta` / `L24..35` specialist modules (`0 GiB` duplicate routed expert RAM, `0` routed expert diffs) earning perpetual inference royalties.
3. **`PleBankNFT` (`ERC-721` ownership + `ERC-1155` mount licenses):** Zero-VRAM NVMe-`mmap` `.plebank` / `.hmem` knowledge banks authored and signed via `hanzo memory ple-bank`, earning perpetual mount royalties.
4. **`ZenLineageRegistry`:** Immutable `Zen 1 -> Zen 8 -> Epoch N` genealogy DAG enforcing a 48-hour optimistic challenge window and automatic rollback to `rollbackAnchorEpochId`.
5. **`VerifierAttestationReceipt` (Soulbound):** Non-transferable `M-of-N` VRF verifier quorum receipt attesting to `12/12` `hanzo science gate` pass and blind `SEI v1.0` (`hanzo science index sei-compare`) statistical significance.

### 2. Three-Chamber Separation of Powers

| Chamber | Authority | Hard Constitutional Limits |
|:--------|:----------|:---------------------------|
| **Chamber 1: Ecosystem DAO** (`ZIP-0603` / `HIP-1480`) | Sets epoch reward budgets, domain priority weights, bond/slash ratios, and bounty pools | **CANNOT** override Chamber 3 cryptographic proofs or bypass an active Chamber 2 safety veto |
| **Chamber 2: Human Domain Expert Guilds** (Soulbound `ExpertRep`) | Curates datasets & `.plebank` banks; runs weekly commit-reveal blind eval families paid by discriminative power; executes dual-blind peer spot-checks; holds Safety & Domain Veto | Non-transferable `ExpertRep`; dishonest peer audits or leakage trigger bond + reputation slashing |
| **Chamber 3: Automated Cryptographic Constitution** | Unbypassable on-chain check requiring `12/12` `hanzo science gate`, `0%` contamination, max domain regression `<= 2.0` pts, lower 95% CI `> +Delta_min`, `0` routed expert diffs, and `M-of-N` `ML-DSA-65` quorum | Immutable contract constants; zero admin bypasses |

### 3. 3-Tier Blind Validation Funnel & Shapley Soup Ablation

1. **Tier 1 (Bonded Pre-Screen):** Contributor locks `minSubmissionBond`; synchronous on-chain `contentDigest` uniqueness check blocks verbatim duplicates; static integrity, `0` routed-expert diff, and canary/privacy guards execute before GPU allocation.
2. **Tier 2 (VRF Blind Quorum A/B + Retention Replay):** Unpredictable VRF-selected `N`-node verifier committee evaluates the candidate on blind `SEI v1.0` / `HII v1.0` panels (`hanzo science index sei-compare`) and `12/12` `hanzo science gate`. Quorum (`M-of-N` valid `ML-DSA-65` receipts) promotes the asset to `Verified`.
3. **Tier 3 (Marginal Leave-One-Out Shapley Ablation):** `hanzo model soup` composes verified assets into candidate epoch soup $S$ and measures marginal contribution $\phi_i = \max(0, \operatorname{Score}(S) - \operatorname{Score}(S \setminus \{i\}))$ on a second disjoint unseen holdout slice. Assets with $\phi_i = 0$ earn `0` reward, neutralizing Sybil splitting and copycat submissions.

### 4. Fair Rewards, 3-Tranche Retention Vesting & Royalties

1. **Tranche 1 (`30%`):** Claimable upon Epoch finalization after the 48-hour optimistic challenge window expires without a valid counterexample or Chamber 2 safety veto.
2. **Tranche 2 (`35%`):** Claimable at `finalizedAt + 7 days` upon verified Day 7 blind retention checkpoint pass.
3. **Tranche 3 (`35%`, exact remainder):** Claimable at `finalizedAt + 30 days` upon verified Day 30 longitudinal retention checkpoint pass.
4. **Perpetual Royalties:** `SkillDeltaNFT`, `PleBankNFT`, and `RftDiscoveryNFT` holders collect perpetual `ERC-2981` inference and `.plebank` mount royalties via pull-payment accounting.

### 5. Six Anti-Spam, Anti-Sybil & Anti-Cheating Defenses

1. **Bond + Compute-Paying Slash:** Non-malicious rejected submissions pay verification compute fees from bond to `verifierFeePoolWei`.
2. **First-to-Commit + Shapley Sybil Immunity:** On-chain `contentDigest` deduplication plus leave-one-out marginal lift `0`-reward rule.
3. **Canary Trap & Privacy-Leak Instant Full Slash:** Confirmed canary or privacy/PII leak slashes `100%` of bond (`50%` burned, `50%` verifier fee pool) and permanently bans both contributor address and `ML-DSA-65` `pqKeyHash`.
4. **VRF Verifier Outlier Slashing:** Dishonest or deviating verifiers lose staked collateral and active committee status.
5. **48-Hour Optimistic Challenge Window + Bug Bounties:** Valid `ML-DSA-65`-verified counterexample automatically reverts the epoch to `rollbackAnchorEpochId` and pays `50%` of slashed bonds as challenger bounty.
6. **Immutable Rollback Anchor:** `ZenLineageRegistry` pins canonical checkpoint resolution to the last verified anchor so rejected epochs never enter production inference meshes.

### 6. Reference Contracts & Cross-Ecosystem Deployment

The audited reference Solidity `^0.8.24` contracts (`IMlDsa65Verifier.sol`, `ExpertGuildRegistry.sol`, `AiImprovementNFT.sol`, and `ZenEpochGovernor.sol`) are maintained in `hanzoai/contracts` (`src/governance/`) and deploy identically across Hanzo L1 (`chainID 36963`) and Zoo Network (`ZIP-0015`) with native NIST FIPS 204 `ML-DSA-65` precompile verification (`ZIP-0005`).

---

## Copyright

Copyright and related rights waived via [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
