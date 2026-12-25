---
zip: 0806
title: "Zoo AI Desktop"
description: "Local-first private AI desktop application that hosts the Zen model family on the user's device, with optional Zoo Cloud routing for larger models"
author: "Zoo Labs Foundation"
status: Draft
implementation-rust: partial
type: Standards Track
category: ZRC
created: 2025-12-15
updated: 2026-12-17
activation: 2025-12-25
tags: [desktop, local-ai, privacy, zen-models, mining, mcp, tauri, single-daemon, auto-discovery]
requires: [419, 822]
related-lps: [LP-0130, LP-0185, LP-0400, LP-5220]
related-hips: [HIP-1146, HIP-1482]
related-papers: [zoo-3-0-launch, zoo-per-llm-chains, hanzo-ai-chain]
---
# ZIP-0806: Zoo AI Desktop

## Abstract

Zoo AI Desktop is the user-facing desktop application that runs the Zen model family locally with no cloud egress by default. It is the consumer endpoint of the Zoo 3.0 GPU-native posture: the same GPU substrate that runs validator-side consensus runs user-side inference. Users with consumer GPUs run `zen4-nano` through `zen4-small` for free; users with larger workloads opt into Zoo Cloud or the Hanzo AI Chain marketplace, with optional confidential routing via F-Chain FHE (LP-013).

## Motivation

1. **Privacy-first AI.** Default posture: weights on the device, queries on the device, signing keys on the device.
2. **Free local inference.** Marginal cost is electricity, not API tokens.
3. **Mining accrual.** Idle GPU cycles earn `$AI` automatically when the user enables mining.
4. **Single distribution.** One installer covers wallet, inference, mining, and MCP tooling.

## Specification

### Stack

- Frontend: React 19 + Tauri 2.8.
- Node & Local AI Backend: Unified single-daemon node binary (`zood` | `hanzod` | `luxd`, `HANZO_BRAND=zoo`, `HANZO_CHAIN_MULTI=1`), attached via the cross-brand auto-discovery contract below ([ZIP-0822](./zip-0822-tri-network-co-validation-poai-and-pq-public-goods.md), `LP-0185`).
- Shared Daemon Ports: `:3690` control & local private AI engine API, `:19630` multi-chain RPC, `:19640–19648` 9-chain Quasar mesh.
- Runtimes: embedded/managed local inference runtime (`llama.cpp`, `vLLM`, `ollama`) selected by hardware capability.
- Persistence: encrypted SQLite per Zoo Web5 / local-first architecture.

### Unified Single-Daemon Auto-Discovery (Normative)

Because `zood`, `hanzod`, and `luxd` are brand-aliased builds of the exact same unified node binary, Zoo AI Desktop MUST enforce **attach-before-spawn** discovery ([ZIP-0822](./zip-0822-tri-network-co-validation-poai-and-pq-public-goods.md) §2, `LP-0185` §3):

1. **Live Control Probe**: Probe `GET http://127.0.0.1:3690/health`. If any brand daemon (`hanzod` | `luxd` | `zood`) is running, Zoo AI Desktop MUST attach to it rather than spawning a second daemon.
2. **Service Registry Probe**: If `:3690/health` is unreachable, inspect the platform service registry for ANY installed brand service — `ai.hanzo.hanzod`, `network.lux.luxd`, `ai.zoo.zood` (macOS `launchd`) or `hanzo.service`, `lux.service`, `zoo.service` (Linux `systemd`) — and start/attach to the existing service rather than registering a duplicate.
3. **Single Primary Tray Node & Shared Local AI**: Exactly **one primary menu-bar / system-tray node** runs per machine (branded to the user's chosen primary network) while co-validating Zoo, Hanzo, and Lux underneath. The daemon's local private AI engine and peer-mesh open models (**Zen**, **Enso**, **Kai**) are shared seamlessly across Zoo App, Hanzo App, Lux App, and connected devices with zero duplicate validator identities.

### Local model registry

- Auto-detects device VRAM and lists eligible Zen models.
- One-click pull from `huggingface.co/zenlm`.
- Model verification via the model's per-LLM chain provenance attestation (per `zoo-per-llm-chains`).

### Inference modes

| Mode | Routing | Cost | Privacy |
|---|---|---|---|
| Local | on-device runtime | electricity only | maximum (no egress) |
| Zoo Cloud | federated GPU capacity (LP-136) | per-token in `$AI` | TEE-attested via A-Chain |
| Hanzo Marketplace | Hanzo AI Chain HMM | per-token in `$AI` | TEE-attested via A-Chain |
| Confidential Cloud | F-Chain FHE (LP-013) | premium per-token | full ciphertext path |

### Mining

- Default: idle-time mining on the device GPU.
- Earnings: roughly 1 `$AI`/min on a recent gaming GPU at default settings; rates depend on market demand.
- Withdrawal: direct to the desktop's local wallet; no custodial path.

### MCP server

The desktop exposes a local MCP server over a Unix socket. Agents (including `zoo-bot` instances per ZIP-0807) can dial the socket to call local tools (file system, calendar, browser automation) within a capability-bounded sandbox.

### Wallet integration

- Built-in wallet using the same key material as the Lux Wallet.
- Auto-import from existing Lux Wallet installations.
- All signing happens locally; signing keys never leave the device.

## Rationale

A first-class desktop app is required because the privacy posture cannot be enforced from a web app: any web context can be compromised by the network, by browser extensions, or by malicious DNS. A native installer with code signing and an OS-enforced sandbox is the minimum viable shape for "your queries do not leave the device".

## Reference Implementation

`~/work/zoo/app` — the Tauri desktop app source.

## Security Considerations

- All telemetry is opt-in and disabled by default.
- All cloud calls require explicit user opt-in per session.
- Wallet keys are stored in the OS-native keychain (macOS Keychain, Windows Credential Manager, Linux Secret Service).
- F-Chain FHE confidential cloud mode validates the ciphertext path end-to-end before submitting; a compromised F-Chain validator cannot decrypt the user's prompt.

## References

- [ZIP-0822](./zip-0822-tri-network-co-validation-poai-and-pq-public-goods.md) — Tri-Network Co-Validation, Shared Open AI Mining (PoAI), and Post-Quantum Public-Goods Security
- [ZIP-0419](./zip-0419-proof-of-ai-consensus.md) — Proof of AI (PoAI)
- `LP-0185` — Tri-Network Co-Validation, Shared Open AI Mining (PoAI), and Post-Quantum Public-Goods Security
- `LP-0400` — Blockchain-Native Datastore (Unified Quasar Coordination Boundary)
- `HIP-1482` — Quasar Infrastructure HA, Fencing, Dataservice Contracts, and O11y-to-PoAI Compute Receipts
- `HIP-1146` — Sandbox — A Lease on Isolated Compute
- `zoo-3-0-launch` paper §5 (Zoo AI Desktop)
- `zoo-per-llm-chains` paper (pooled GPU hosting)
- Hanzo AI Chain whitepaper (HMM marketplace)
