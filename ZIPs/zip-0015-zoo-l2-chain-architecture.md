---
zip: 15
title: "Zoo Sovereign L1 Chain Architecture"
description: "Zoo Network operates as a sovereign L1 chain under Quasar consensus (LP-0110) and LP-1030 canonical genesis (200200/200201/200202, ProfileID 0x04)"
author: "Zoo Labs Foundation"
status: Final
implementation-go: partial
implementation-rust: partial
implementation-cpp: partial
type: "Standards Track"
category: "Core"
created: 2025-12-27
updated: 2026-12-15
requires: []
related-lps: [LP-0045, LP-0110, LP-0280, LP-1030, LP-4970]
---
# ZIP-0015: Zoo Sovereign L1 Chain Architecture

## Abstract

> **Architecture Update (2026-12-15):** Zoo has graduated from its initial L2 /
> legacy `nova` specification to **sovereign L1** status under **Quasar
> consensus** (`LP-0100`/`LP-0110`) and canonical genesis registration
> (`LP-1030`, `registries/networks.v1.json`), with `ProfileID = 0x04`
> (`ZOO_STRICT_PQ`) and full 3-client conformance (`luxd`, `hanzod`, `zood`)
> adopted via [ZIP-0043](./zip-0043-joint-multi-client-conformance.md).

Zoo Network operates as a sovereign L1 chain in the Lux ecosystem with its own
independent validator set, Quasar ⅔-stake finality (`LP-0110`), brand-owned
genesis in `zooai/universe/configs/genesis/`, and native Warp cross-chain
interoperability with Lux Primary and Hanzo Sovereign L1.

## Motivation

Zoo Labs Foundation chose the L2 model for several strategic reasons:

1. **Lower barrier to entry**: No need to bootstrap a separate validator set
2. **Inherited security**: Benefits from Lux primary network's Byzantine fault tolerance
3. **Focus on mission**: Conservation and AI research, not validator operations
4. **Ecosystem alignment**: Deeper integration with Lux Network
5. **Faster iteration**: Quicker upgrades without validator coordination

## Specification

### Chain Configuration

```yaml
chain:
  name: Zoo
  type: L1
  chainId: 200200 # mainnet (200201 testnet, 200202 devnet)
  profileId: "0x04" # ZOO_STRICT_PQ (LP-1030 / ZIP-0043)
  ticker: ZOO
  
validation:
  type: independent
  minValidators: 4
  stakingToken: ZOO
  
consensus:
  engine: quasar # supersedes legacy nova (LP-0100 / LP-0110)
  transport: zap # NODE_PQ_HANDSHAKE_V1 (LP-10602)
  finalityThreshold: "2/3-stake"
```

### Genesis Configuration

Authoritative Zoo genesis artifacts live in `zooai/universe/configs/genesis/{mainnet,testnet,devnet}/genesis.json`
per `LP-1030` and `registries/networks.v1.json`:

```json
{
  "config": {
    "chainId": 200200,
    "chainType": "L1",
    "validatorSet": {
      "type": "independent",
      "minValidators": 4
    },
    "consensus": {
      "engine": "quasar",
      "profileId": "0x04"
    }
  },
  "timestamp": "0x0",
  "gasLimit": "0xb71b00",
  "alloc": {
    "0x9011E888251AB053B7bD1cdB598Db4f9DEd94714": {
      "balance": "0x..."
    }
  }
}
```

### Network Endpoints

| Network | Lux `networkID` | EVM Chain ID | Canonical RPC Endpoint (`LP-0280`) |
|---------|---:|---:|---|
| Mainnet | 1 | 200200 | `https://api.zoo.network/v1/chain/zoo/rpc` |
| Testnet | 2 | 200201 | `https://testnet.zoo.network/v1/chain/zoo-testnet/rpc` |
| Devnet  | 3 | 200202 | `https://devnet.zoo.network/v1/chain/zoo-devnet/rpc` |

### Validation Model

As a sovereign L1 (`LP-0110`, `LP-1030`, `LP-1020`), Zoo transactions are validated by Zoo's independent Quasar validator set:

```
User Transaction → Zoo Sovereign L1 → Zoo Quasar Validators (2/3-stake) → Finality
```

**Benefits:**
- No separate staking required for Zoo validators
- Immediate security inheritance (80%+ BFT)
- Shared infrastructure with Lux ecosystem
- Cross-chain Warp messaging built-in

**Tradeoffs:**
- Less sovereignty over consensus parameters
- Dependent on primary network health
- Shared block space with other L2s

### Cross-Chain Communication

Zoo uses Warp messaging for cross-chain operations:

```solidity
// Send message to Hanzo (L1)
IWarpMessenger(WARP_ADDRESS).sendMessage(
    HANZO_CHAIN_ID,
    abi.encode(payload)
);

// Receive message from C-Chain
function receiveWarpMessage(bytes calldata message) external {
    require(msg.sender == WARP_ADDRESS);
    // Process cross-chain message
}
```

### Upgrade Path

Zoo can upgrade to L1 (sovereign) status if needed:

```bash
# Future: Migrate to L1 with own validators
lux chain upgrade zoo --type l1 --validators validator-set.json
```

This would require:
1. Establishing independent validator set
2. Migrating staking economics
3. Deploying validator infrastructure
4. Coordinating network upgrade

## Rationale

### Why L2 over L1?

| Factor | L1 (Sovereign) | L2 (Zoo's Choice) |
|--------|----------------|-------------------|
| Validator ops | Required | Not required |
| Security bootstrap | Months | Immediate |
| Focus | Infrastructure | Mission (conservation) |
| Upgrade speed | Slow (validator coord) | Fast |
| Cross-chain | Manual setup | Built-in |

### Comparison with Hanzo

Both Zoo and Hanzo now operate as sovereign L1s registered under `LP-1030` (`registries/networks.v1.json`) and qualified across Go (`luxd`), Rust (`hanzod`), and C++ (`zood`) per `LP-0045`:

| Chain | Type | Validators | Profile ID | Use Case |
|-------|------|------------|------------|----------|
| **Zoo** | Sovereign L1 | Independent Quasar set | `0x04` (`ZOO_STRICT_PQ`) | Conservation, DeSci, community AI |
| **Hanzo** | Sovereign L1 | Independent Quasar set | `0x05` (`HANZO_STRICT_PQ`) | AI compute, PoAI settlement |

## Security Considerations

### Inherited Security

Zoo inherits Lux primary network security:
- 80%+ Byzantine fault tolerance
- Economic security from LUX staking
- Battle-tested consensus (Quasar family)

### Chain-Specific Security

Zoo implements additional security measures:
- Conservation fund multisig (3-of-5)
- AI model attestation via Z-Chain
- Cross-chain message validation

## Implementation

### Deployment

```bash
# Deploy Zoo to mainnet (L2 mode)
lux chain deploy zoo --mainnet --type l2

# Verify chain type
lux chain info zoo
# Output: Type: L2 (Primary Network Validated)
```

### Integration with LP-0011

Zoo follows the L2 specification defined in LP-0011:
- Genesis format compliance
- CLI command compatibility
- Warp messaging support
- Upgrade path documentation

## References

- [LP-0045: Joint Multi-Client Conformance Standard](https://lps.lux.network/lp-0045)
- [LP-0110: Quasar Unified Consensus Protocol](https://lps.lux.network/lp-0110)
- [LP-0280: Canonical Node RPC Conformance Standard](https://lps.lux.network/lp-0280)
- [LP-1030: Genesis Canonical Shape](https://lps.lux.network/lp-1030)
- [ZIP-0000: Zoo Ecosystem Architecture](./zip-0000-zoo-ecosystem-architecture-framework.md)
- [ZIP-0043: Joint Multi-Client Conformance](./zip-0043-joint-multi-client-conformance.md)
- [HIP-0101: Hanzo-Lux Bridge Protocol](https://hips.hanzo.ai/hip-0101)

## Copyright

Copyright and related rights waived via [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
