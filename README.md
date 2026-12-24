# Zoo Improvement Proposals (ZIPs)

Zoo Improvement Proposals (ZIPs) are the primary mechanism for proposing new features, gathering community input, and documenting design decisions for the Zoo ecosystem. This process ensures that changes to the Zoo platform are transparently reviewed and achieve community consensus before implementation.

## Mission: Democratizing AI Through Decentralization

**Zoo Labs Foundation** (501c3 non-profit) is building a decentralized network to democratize access to AI through:

- **Decentralized AI Training**: Distributed compute marketplace enabling anyone to contribute GPU resources for training frontier AI models
- **Open Source Frontier AI**: [Zen model family](https://zenlm.ai) - ultra-efficient LLMs from 600M to 480B parameters, co-developed with Hanzo AI Inc (Techstars '17)
- **Collective Intelligence**: Byzantine-robust coordination enabling multiple AI agents to learn and adapt together (Decentralized Semantic Optimization)
- **Verifiable AI Compute**: Proof of AI (PoAI) consensus mechanism ensuring quality and authenticity of AI inference and training work
- **Fair Distribution**: Historic October 2021 genesis with 100% airdrop to CryptoZoo community - no presale, no VC allocation

**Website**: [zoo.ngo](https://zoo.ngo) | **ZIPs**: [zips.zoo.ngo](https://zips.zoo.ngo) | **Papers**: [papers.zoo.ngo](https://papers.zoo.ngo) | **Formal Proofs**: [proofs.zoo.ngo](https://proofs.zoo.ngo)
**Cross-Ecosystem**: [Hanzo HIPs](https://hips.hanzo.ai) | [Hanzo Papers](https://papers.hanzo.ai) | [Lux LPs](https://lps.lux.network) | [Lux Papers](https://papers.lux.network) | **Models**: [ZenLM](https://huggingface.co/zenlm)

## What is a ZIP?

A Zoo Improvement Proposal (ZIP) is a design document that provides information to the Zoo community about a proposed change to the system. ZIPs serve as the formal pathway to introduce improvements and build agreement on their adoption. They are used for:
- Proposing new DeFi protocols and NFT standards
- Defining AI-powered gaming mechanics
- Collecting community input on metaverse features
- Documenting design decisions for DAO governance

## Quick Start

- 📖 New to ZIPs? Begin with ZIP-0, which provides an overview of the Zoo ecosystem
- 🚀 Create a new ZIP: Use the provided template to scaffold a proposal draft
- 📋 View all ZIPs: the [ZIP Index](#zip-index) below, or browse them at [zips.zoo.ngo](https://zips.zoo.ngo)
- 🔍 Check status: a ZIP's `status:` frontmatter is the source of truth; the index is generated from it

## Core Research Papers & Pure-PQ Standards

Zoo Labs Foundation publishes academic research, ZenLM model papers, and formal soundness proofs at **[papers.zoo.ngo](https://papers.zoo.ngo)** (machine-readable index: [`papers.zoo.ngo/papers.json`](https://papers.zoo.ngo/papers.json), browseable via [zips.zoo.ngo/papers](https://zips.zoo.ngo/papers/)):

- **[Pure-PQ Native Standard (ZIP-0823)](./ZIPs/zip-0823-unified-pq-quasar-ha-zapdb-and-production-standard.md)** — `ML-KEM-1024 + FIPS 204 ML-DSA-65` default strict post-quantum transport with explicit opt-out for legacy edge adapters
- **[ZenLM Open-Weight Series (Zen 5–8)](https://papers.zoo.ngo)** — Flagship architecture papers including [Zen 8 Neural MoE](https://papers.zoo.ngo/zen8-neural-moe/), [Zen 7](https://papers.zoo.ngo/zen7/), [Zen 6 & Ternary QAT](https://papers.zoo.ngo/zen6-ternary-qat/), and [Zen 5](https://papers.zoo.ngo/zen5/)
- **[Formal Soundness Proofs](https://proofs.zoo.ngo)** — [Proof-of-Inference Soundness](https://papers.zoo.ngo/proof-of-inference-soundness/), [Proof-of-Inference Emission](https://papers.zoo.ngo/proof-of-inference-emission/), [Thinking Chains Soundness](https://papers.zoo.ngo/thinking-chains-soundness/), [Per-LLM Chain Soundness](https://papers.zoo.ngo/zoo-per-llm-chain-soundness/), and [Zoo DAO Governance Soundness](https://papers.zoo.ngo/zoo-dao-governance-soundness/)
- **[Proof of AI & DSO/ASO](https://papers.zoo.ngo/zoo-poai-consensus/)** — CPU-verifiable useful compute, Decentralized Semantic Optimization, Active Semantic Optimization, and Hamiltonian Market Maker
- **Cross-Ecosystem Standards**: [Hanzo HIPs](https://hips.hanzo.ai) · [Hanzo Papers](https://papers.hanzo.ai) · [Lux LPs](https://lps.lux.network) · [Lux Papers](https://papers.lux.network)

## ZIP Index

152 proposals. Generated from the ZIP frontmatter by `scripts/index.py` -- edit the ZIP, not this table.

`status:` is one word for a whole proposal, so it cannot say that Go has a thing and Rust does not. A ZIP may also carry `implementation-go`, `implementation-cpp`, `implementation-rust`. An empty cell is not `none` -- it means nobody has read that runtime yet, and the two are counted apart here.

| | shipped | partial | none | not assessed |
|:--|--:|--:|--:|--:|
| Go | 2 | 13 | 4 | 133 |
| C++ | 0 | 5 | 0 | 147 |
| Rust | 0 | 7 | 0 | 145 |

| Number | Title | Type | Status | Go | C++ | Rust |
|:-------|:------|:-----|:-------|:--|:--|:--|
| [ZIP-0000](./ZIPs/zip-0000-zoo-ecosystem-architecture-framework.md) | Zoo Ecosystem Architecture & Framework | Meta | Living | - | - | - |
| [ZIP-0002](./ZIPs/zip-0002-genesis-airdrop-to-original-zoo-token-victims.md) | Genesis Airdrop to Original ZOO Token Victims | Standards Track | Final | - | - | - |
| [ZIP-0004](./ZIPs/zip-0004-gaming-standards-for-zoo-ecosystem.md) | Gaming Standards for Zoo Ecosystem | Standards Track | Draft | - | - | - |
| [ZIP-0005](./ZIPs/zip-0005-post-quantum-security-for-defi-nfts.md) | Post-Quantum Security for DeFi & NFTs | Standards Track | Final | partial | - | - |
| [ZIP-0006](./ZIPs/zip-0006-user-owned-ai-models-on-zoo-nft-based-model-ownership.md) | User-Owned AI Models on Zoo - NFT-Based Model Ownership | Standards Track | Draft | - | - | - |
| [ZIP-0007](./ZIPs/zip-0007-bitdelta-deltasoup-personalized-and-community-ai.md) | BitDelta + DeltaSoup - Personalized and Community AI | Standards Track | Draft | - | - | - |
| [ZIP-0008](./ZIPs/zip-0008-specialized-avatar-tutors-for-personalized-learning-with-prerequisite-scaffolding.md) | Specialized Avatar Tutors for Personalized Learning with ... | Standards Track | Draft | - | - | - |
| [ZIP-0010](./ZIPs/zip-0010-zoo-launch-models-eco-1-coder-1-and-nano-1.md) | Zoo Launch Models - Eco-1, Coder-1, and Nano-1 | Standards Track | Draft | - | - | - |
| [ZIP-0011](./ZIPs/zip-0011-spatial-web-active-inference-and-agent-to-agent-economies-for-zoo-ai.md) | Spatial Web, Active Inference, and Agent-to-Agent Economi... | Standards Track | Draft | - | - | - |
| [ZIP-0012](./ZIPs/zip-0012-lp-integration-chain-agnostic-ai-standards.md) | LP (Lux Proposals) Integration - Chain-Agnostic AI Standards | Standards Track | Draft | - | - | - |
| [ZIP-0014](./ZIPs/zip-0014-zoo-kms-integration-via-lux-kms.md) | Zoo KMS Integration via Lux KMS | Infrastructure | Final | partial | - | - |
| [ZIP-0015](./ZIPs/zip-0015-zoo-l2-chain-architecture.md) | Zoo Sovereign L1 Chain Architecture | Standards Track | Final | partial | partial | partial |
| [ZIP-0016](./ZIPs/zip-0016-zoo-token-economics.md) | ZOO Token Economics | Standards Track | Draft | - | - | - |
| [ZIP-0017](./ZIPs/zip-0017-dao-governance-framework.md) | DAO Governance Framework | Standards Track | Draft | - | - | - |
| [ZIP-0018](./ZIPs/zip-0018-treasury-management-protocol.md) | Treasury Management Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0019](./ZIPs/zip-0019-validator-rewards-conservation-split.md) | Validator Rewards Conservation Split | Standards Track | Draft | - | - | - |
| [ZIP-0020](./ZIPs/zip-0020-impact-metric-oracle.md) | Impact Metric Oracle | Standards Track | Draft | - | - | - |
| [ZIP-0021](./ZIPs/zip-0021-zoo-naming-service.md) | Zoo Naming Service | Standards Track | Draft | - | - | - |
| [ZIP-0022](./ZIPs/zip-0022-multi-chain-bridge-standard.md) | Multi-Chain Bridge Standard | Standards Track | Draft | - | - | - |
| [ZIP-0023](./ZIPs/zip-0023-community-grant-program.md) | Community Grant Program | Standards Track | Draft | - | - | - |
| [ZIP-0024](./ZIPs/zip-0024-data-availability-layer.md) | Data Availability Layer | Standards Track | Draft | - | - | - |
| [ZIP-0025](./ZIPs/zip-0025-privacy-preserving-donations.md) | Privacy-Preserving Donations | Standards Track | Draft | - | - | - |
| [ZIP-0026](./ZIPs/zip-0026-ecosystem-reputation-system.md) | Ecosystem Reputation System | Standards Track | Draft | - | - | - |
| [ZIP-0027](./ZIPs/zip-0027-emergency-governance-protocol.md) | Emergency Governance Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0028](./ZIPs/zip-0028-zoo-sdk-specification.md) | Zoo SDK Specification | Standards Track | Draft | - | - | - |
| [ZIP-0029](./ZIPs/zip-0029-gasless-transactions-for-conservation.md) | Gasless Transactions for Conservation | Standards Track | Draft | - | - | - |
| [ZIP-0030](./ZIPs/zip-0030-on-chain-species-registry.md) | On-Chain Species Registry | Standards Track | Draft | - | - | - |
| [ZIP-0031](./ZIPs/zip-0031-brand-sovereignty-and-federation-discovery.md) | Zoo adopts LP-0010: Brand Sovereignty and Federation Disc... | Meta | Final | partial | - | - |
| [ZIP-0032](./ZIPs/zip-0032-onchain-federation-registry.md) | Zoo adopts LP-0011: Onchain Federation Registry | Standards Track | Draft | - | - | - |
| [ZIP-0033](./ZIPs/zip-0033-zoo-did.md) | Zoo Decentralized Identification Service (DID) | Standards Track | Draft | - | - | - |
| [ZIP-0034](./ZIPs/zip-0034-zoo-xp-quests.md) | Zoo XP & Quests Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0035](./ZIPs/zip-0035-zoo-supply-and-the-50-50-foundation-split.md) | ZOO Supply and the 50/50 Foundation Split | Standards Track | Draft | - | - | - |
| [ZIP-0036](./ZIPs/zip-0036-zoo-dao-safe-and-foundation-ownership.md) | Zoo DAO Safe & Zoo Z Safe — Foundation Ownership | Standards Track | Draft | - | - | - |
| [ZIP-0037](./ZIPs/zip-0037-azorius-sub-dao-structure.md) | Azorius Sub-DAO Structure | Standards Track | Draft | - | - | - |
| [ZIP-0042](./ZIPs/zip-0042-cross-ecosystem-interoperability-standard.md) | Cross-Ecosystem Interoperability Standard | Standards Track | Draft | - | - | - |
| [ZIP-0043](./ZIPs/zip-0043-joint-multi-client-conformance.md) | Joint Multi-Client Conformance | Standards Track | Draft | partial | partial | partial |
| [ZIP-0095](./ZIPs/zip-0095-leaderless-permissionless-open-superintelligence-protocol.md) | Leaderless Permissionless Open Superintelligence Protocol... | Standards Track | Draft | - | - | partial |
| [ZIP-0100](./ZIPs/zip-0100-zoo-contract-registry.md) | Zoo Contract Registry | Standards Track | Living | - | - | - |
| [ZIP-0101](./ZIPs/zip-0101-conservation-bond-protocol.md) | Conservation Bond Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0102](./ZIPs/zip-0102-impact-yield-vaults.md) | Impact Yield Vaults | Standards Track | Draft | - | - | - |
| [ZIP-0103](./ZIPs/zip-0103-green-staking-mechanism.md) | Green Staking Mechanism | Standards Track | Draft | - | - | - |
| [ZIP-0104](./ZIPs/zip-0104-research-funding-dao-treasury.md) | Research Funding DAO Treasury | Standards Track | Draft | - | - | - |
| [ZIP-0105](./ZIPs/zip-0105-carbon-credit-dex.md) | Carbon Credit DEX | Standards Track | Draft | - | - | - |
| [ZIP-0106](./ZIPs/zip-0106-automated-market-maker-for-conservation.md) | Automated Market Maker for Conservation | Standards Track | Draft | - | - | - |
| [ZIP-0107](./ZIPs/zip-0107-impact-lending-protocol.md) | Impact Lending Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0108](./ZIPs/zip-0108-carbon-offset-tokenization.md) | Carbon Offset Tokenization | Standards Track | Draft | - | - | - |
| [ZIP-0109](./ZIPs/zip-0109-wildlife-insurance-protocol.md) | Wildlife Insurance Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0110](./ZIPs/zip-0110-conservation-dao-treasury-yield.md) | Conservation DAO Treasury Yield | Standards Track | Draft | - | - | - |
| [ZIP-0111](./ZIPs/zip-0111-impact-perpetuals-market.md) | Impact Perpetuals Market | Standards Track | Draft | - | - | - |
| [ZIP-0112](./ZIPs/zip-0112-micro-donation-streaming.md) | Micro-Donation Streaming | Standards Track | Draft | - | - | - |
| [ZIP-0113](./ZIPs/zip-0113-habitat-restoration-bonds.md) | Habitat Restoration Bonds | Standards Track | Draft | - | - | - |
| [ZIP-0201](./ZIPs/zip-0201-species-adoption-certificate-protocol.md) | Species Adoption Certificate Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0202](./ZIPs/zip-0202-conservation-badge-standard.md) | Conservation Badge Standard | Standards Track | Draft | - | - | - |
| [ZIP-0203](./ZIPs/zip-0203-habitat-nft-fractional-ownership.md) | Habitat NFT Fractional Ownership | Standards Track | Draft | - | - | - |
| [ZIP-0204](./ZIPs/zip-0204-dynamic-metadata-living-nfts.md) | Dynamic Metadata for Living NFTs | Standards Track | Draft | - | - | - |
| [ZIP-0205](./ZIPs/zip-0205-wildlife-photography-nft-standard.md) | Wildlife Photography NFT Standard | Standards Track | Draft | - | - | - |
| [ZIP-0206](./ZIPs/zip-0206-nft-conservation-royalties.md) | NFT Conservation Royalties | Standards Track | Draft | - | - | - |
| [ZIP-0207](./ZIPs/zip-0207-breeding-simulation-nft.md) | Breeding Simulation NFT | Standards Track | Draft | - | - | - |
| [ZIP-0208](./ZIPs/zip-0208-endangered-species-collection.md) | Endangered Species Collection | Standards Track | Draft | - | - | - |
| [ZIP-0209](./ZIPs/zip-0209-nft-backed-microhabitat.md) | NFT-Backed Microhabitat | Standards Track | Draft | - | - | - |
| [ZIP-0210](./ZIPs/zip-0210-cross-collection-composability.md) | Cross-Collection Composability | Standards Track | Draft | - | - | - |
| [ZIP-0300](./ZIPs/zip-0300-virtual-habitat-simulation-protocol.md) | Virtual Habitat Simulation Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0301](./ZIPs/zip-0301-play-to-conserve-game-mechanics.md) | Play-to-Conserve Game Mechanics | Standards Track | Draft | - | - | - |
| [ZIP-0302](./ZIPs/zip-0302-ai-wildlife-behavior-engine.md) | AI Wildlife Behavior Engine | Standards Track | Draft | - | - | - |
| [ZIP-0303](./ZIPs/zip-0303-multiplayer-conservation-game-protocol.md) | Multiplayer Conservation Game Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0304](./ZIPs/zip-0304-game-asset-interoperability.md) | Game Asset Interoperability | Standards Track | Draft | - | - | - |
| [ZIP-0305](./ZIPs/zip-0305-leaderboard-oracle.md) | Leaderboard Oracle | Standards Track | Draft | - | - | - |
| [ZIP-0306](./ZIPs/zip-0306-virtual-sanctuary-governance.md) | Virtual Sanctuary Governance | Standards Track | Draft | - | - | - |
| [ZIP-0400](./ZIPs/zip-0400-conversational-ai-for-conservation.md) | Conversational AI for Conservation | Standards Track | Final | - | - | - |
| [ZIP-0401](./ZIPs/zip-0401-persistent-semantic-memory.md) | Persistent Semantic Memory | Standards Track | Final | - | - | - |
| [ZIP-0402](./ZIPs/zip-0402-ai-augmented-nfts.md) | AI-Augmented NFTs | Standards Track | Draft | - | - | - |
| [ZIP-0403](./ZIPs/zip-0403-on-chain-ai-identity.md) | On-Chain AI Identity | Standards Track | Final | - | - | - |
| [ZIP-0404](./ZIPs/zip-0404-content-addressable-semantic-memory.md) | Content-Addressable Semantic Memory System | Standards Track | Final | - | - | - |
| [ZIP-0405](./ZIPs/zip-0405-conservation-aware-language-models.md) | Conservation-Aware Language Models | Standards Track | Draft | - | - | - |
| [ZIP-0406](./ZIPs/zip-0406-multimodal-conservation-ai.md) | Multi-Modal Conservation AI | Standards Track | Draft | - | - | - |
| [ZIP-0408](./ZIPs/zip-0408-unified-multimodal-architecture.md) | Unified Multimodal Architecture (Jin) | Standards Track | Final | - | - | - |
| [ZIP-0409](./ZIPs/zip-0409-active-semantic-optimization.md) | Active Semantic Optimization (ASO) | Standards Track | Draft | - | - | - |
| [ZIP-0410](./ZIPs/zip-0410-decentralized-semantic-optimization.md) | Decentralized Semantic Optimization (DSO) | Standards Track | Draft | - | - | - |
| [ZIP-0411](./ZIPs/zip-0411-ai-powered-search-with-rag.md) | AI-Powered Search with RAG | Standards Track | Final | - | - | - |
| [ZIP-0412](./ZIPs/zip-0412-mcp-server-architecture.md) | MCP Server Architecture | Standards Track | Final | - | - | - |
| [ZIP-0413](./ZIPs/zip-0413-foundation-language-model-architecture.md) | Foundation Language Model Architecture (Zen Base) | Standards Track | Draft | - | - | - |
| [ZIP-0414](./ZIPs/zip-0414-mixture-of-distilled-experts.md) | Mixture of Distilled Experts (MoDE) | Standards Track | Draft | - | - | - |
| [ZIP-0415](./ZIPs/zip-0415-code-intelligence-at-scale.md) | Code Intelligence at Scale (Zen-Code) | Standards Track | Final | - | - | - |
| [ZIP-0416](./ZIPs/zip-0416-vision-language-models.md) | Vision-Language Models (Zen-VL) | Standards Track | Final | - | - | - |
| [ZIP-0417](./ZIPs/zip-0417-realtime-conversational-ai.md) | Real-Time Conversational AI (Zen-Live) | Standards Track | Final | - | - | - |
| [ZIP-0418](./ZIPs/zip-0418-hamiltonian-large-language-models.md) | Hamiltonian Large Language Models (HLLM) | Standards Track | Draft | - | - | - |
| [ZIP-0419](./ZIPs/zip-0419-proof-of-ai-consensus.md) | Proof of AI (PoAI) | Standards Track | Draft | partial | - | - |
| [ZIP-0420](./ZIPs/zip-0420-7680-dimensional-embeddings.md) | 7680-Dimensional Embeddings (Zen-Reranker) | Standards Track | Draft | - | - | - |
| [ZIP-0421](./ZIPs/zip-0421-training-free-preference-optimization.md) | Training-Free Preference Optimization (GRPO) | Standards Track | Draft | - | - | - |
| [ZIP-0422](./ZIPs/zip-0422-computer-use-framework.md) | Computer Use Framework (Operative) | Standards Track | Final | - | - | - |
| [ZIP-0423](./ZIPs/zip-0423-privacy-preserving-ai-training.md) | Privacy-Preserving AI Training (FHE) | Standards Track | Draft | partial | - | - |
| [ZIP-0424](./ZIPs/zip-0424-federated-wildlife-monitoring.md) | Federated Wildlife Monitoring | Standards Track | Draft | - | - | - |
| [ZIP-0425](./ZIPs/zip-0425-satellite-ecological-monitoring.md) | Satellite Ecological Monitoring | Standards Track | Draft | - | - | - |
| [ZIP-0426](./ZIPs/zip-0426-1m-token-context-extension.md) | 1M Token Context Extension | Standards Track | Draft | - | - | - |
| [ZIP-0427](./ZIPs/zip-0427-bitdelta-model-compression.md) | BitDelta Model Compression | Standards Track | Final | - | - | - |
| [ZIP-0428](./ZIPs/zip-0428-knowledge-distillation-pipeline.md) | Knowledge Distillation Pipeline | Standards Track | Final | - | - | - |
| [ZIP-0429](./ZIPs/zip-0429-multilingual-100-language-coverage.md) | Multilingual 100+ Language Coverage | Standards Track | Draft | - | - | - |
| [ZIP-0430](./ZIPs/zip-0430-ai-safety-framework.md) | AI Safety Framework (Zen-Guard) | Standards Track | Final | - | - | - |
| [ZIP-0431](./ZIPs/zip-0431-neural-machine-translation.md) | Neural Machine Translation (Zen-Translator) | Standards Track | Final | - | - | - |
| [ZIP-0432](./ZIPs/zip-0432-sovereign-ai-memory.md) | Sovereign AI Memory | Standards Track | Draft | - | - | - |
| [ZIP-0434](./ZIPs/zip-0434-decentralized-training-infrastructure.md) | Decentralized Training Infrastructure | Standards Track | Draft | - | - | - |
| [ZIP-0500](./ZIPs/zip-0500-esg-principles-conservation-impact.md) | ESG Principles for Conservation Impact | Meta | Living | - | - | - |
| [ZIP-0501](./ZIPs/zip-0501-conservation-impact-measurement.md) | Conservation Impact Measurement | Meta | Living | - | - | - |
| [ZIP-0502](./ZIPs/zip-0502-wildlife-corridor-mapping.md) | Wildlife Corridor Mapping | Standards Track | Draft | - | - | - |
| [ZIP-0503](./ZIPs/zip-0503-anti-poaching-alert-network.md) | Anti-Poaching Alert Network | Standards Track | Draft | - | - | - |
| [ZIP-0504](./ZIPs/zip-0504-marine-conservation-tracking.md) | Marine Conservation Tracking | Standards Track | Draft | - | - | - |
| [ZIP-0505](./ZIPs/zip-0505-reforestation-verification.md) | Reforestation Verification | Standards Track | Draft | - | - | - |
| [ZIP-0510](./ZIPs/zip-0510-species-protection-monitoring.md) | Species Protection & Monitoring | Meta | Living | - | - | - |
| [ZIP-0520](./ZIPs/zip-0520-habitat-conservation.md) | Habitat Conservation | Meta | Living | - | - | - |
| [ZIP-0530](./ZIPs/zip-0530-community-partnerships-fpic.md) | Community Partnerships & FPIC | Meta | Living | - | - | - |
| [ZIP-0540](./ZIPs/zip-0540-research-ethics-data-governance.md) | Research Ethics & Data Governance | Meta | Living | - | - | - |
| [ZIP-0550](./ZIPs/zip-0550-conservation-standards-alignment.md) | Conservation Standards Alignment Matrix | Meta | Living | - | - | - |
| [ZIP-0560](./ZIPs/zip-0560-evidence-locker-index.md) | Evidence Locker Index | Meta | Living | - | - | - |
| [ZIP-0570](./ZIPs/zip-0570-zoo-labs-impact-thesis.md) | Zoo Labs Impact Thesis | Meta | Living | - | - | - |
| [ZIP-0600](./ZIPs/zip-0600-desci-protocol-framework.md) | DeSci Protocol Framework | Standards Track | Draft | - | - | - |
| [ZIP-0601](./ZIPs/zip-0601-open-biodiversity-database-standard.md) | Open Biodiversity Database Standard | Standards Track | Draft | - | - | - |
| [ZIP-0602](./ZIPs/zip-0602-citizen-science-contribution-protocol.md) | Citizen Science Contribution Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0603](./ZIPs/zip-0603-research-dao-governance.md) | Research DAO Governance | Standards Track | Draft | - | - | - |
| [ZIP-0604](./ZIPs/zip-0604-decentralized-peer-review.md) | Decentralized Peer Review | Standards Track | Draft | - | - | - |
| [ZIP-0605](./ZIPs/zip-0605-open-access-publication-protocol.md) | Open Access Publication Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0606](./ZIPs/zip-0606-reproducibility-attestation.md) | Reproducibility Attestation | Standards Track | Draft | - | - | - |
| [ZIP-0700](./ZIPs/zip-0700-zrc-20-fungible-token-standard.md) | ZRC-20: Fungible Token Standard | Standards Track | Draft | - | - | - |
| [ZIP-0701](./ZIPs/zip-0701-zrc-721-nft-standard.md) | ZRC-721: Non-Fungible Token Standard | Standards Track | Draft | - | - | - |
| [ZIP-0702](./ZIPs/zip-0702-zrc-1155-multi-token-standard.md) | ZRC-1155: Multi-Token Standard | Standards Track | Draft | - | - | - |
| [ZIP-0703](./ZIPs/zip-0703-token-bound-accounts-for-wildlife.md) | Token-Bound Accounts for Wildlife NFTs | Standards Track | Draft | - | - | - |
| [ZIP-0800](./ZIPs/zip-0800-zoo-lux-bridge-protocol.md) | Zoo-Lux Bridge Protocol | Standards Track | Draft | - | - | - |
| [ZIP-0801](./ZIPs/zip-0801-zoo-hanzo-settlement-integration.md) | Zoo-Hanzo Settlement Integration | Standards Track | Draft | - | - | - |
| [ZIP-0802](./ZIPs/zip-0802-omnichain-teleport.md) | Zoo Omnichain Teleport Extension | Standards Track | Final | - | - | - |
| [ZIP-0803](./ZIPs/zip-0803-encrypted-streaming-replication.md) | Encrypted Streaming Replication for Zoo Services | Standards Track | Final | shipped | - | - |
| [ZIP-0804](./ZIPs/zip-0804-zoo-l1-graduation.md) | Zoo L1 Graduation | Standards Track | Draft | partial | - | - |
| [ZIP-0805](./ZIPs/zip-0805-zoo-dex.md) | Zoo DEX (V2/V3 Native, V4 Lux DEX Precompile) | Standards Track | Draft | partial | - | - |
| [ZIP-0806](./ZIPs/zip-0806-zoo-ai-desktop.md) | Zoo AI Desktop | Standards Track | Draft | - | - | partial |
| [ZIP-0807](./ZIPs/zip-0807-zoo-bot.md) | zoo-bot — Pure-Go Agentic Bot Framework | Standards Track | Draft | none | - | - |
| [ZIP-0808](./ZIPs/zip-0808-zoo-bridge.md) | Zoo Bridge — Cross-Ecosystem Bridge for Zoo L1 | Standards Track | Draft | none | - | - |
| [ZIP-0809](./ZIPs/zip-0809-mesh-identity-gossip-and-payments.md) | Mesh Identity, Gossip & Payments (PQ) — Zoo mirror of HIP... | Standards Track | Draft | - | - | - |
| [ZIP-0810](./ZIPs/zip-0810-z-chain-pq-identity-rollup.md) | Z-Chain — Post-Quantum Identity & Attestation Rollup (Zoo... | Standards Track | Draft | - | - | - |
| [ZIP-0811](./ZIPs/zip-0811-q-chain-finality-blocks.md) | Q-Chain — Quasar Finality Block Standard (Zoo mirror of H... | Standards Track | Draft | none | - | - |
| [ZIP-0812](./ZIPs/zip-0812-pulsar-m-dkg.md) | Pulsar-M — Threshold ML-DSA DKG & Signing (Zoo mirror of ... | Standards Track | Draft | partial | - | - |
| [ZIP-0813](./ZIPs/zip-0813-wallet-pq-account-type.md) | Wallet PQ Account Type — Zoo mirror of HIP-0085 | Standards Track | Draft | - | - | - |
| [ZIP-0814](./ZIPs/zip-0814-tx-auth-envelope.md) | TxAuthEnvelope — Zoo mirror of HIP-0086 | Standards Track | Draft | - | - | - |
| [ZIP-0815](./ZIPs/zip-0815-pq-permit.md) | PQ Permit — Zoo mirror of HIP-0087 | Standards Track | Draft | - | - | - |
| [ZIP-0816](./ZIPs/zip-0816-session-kem.md) | Session KEM — Zoo mirror of HIP-0088 | Standards Track | Draft | - | - | - |
| [ZIP-0817](./ZIPs/zip-0817-drbg-randomness-beacon.md) | DRBG / Randomness Beacon — Zoo mirror of HIP-0089 | Standards Track | Draft | - | - | - |
| [ZIP-0818](./ZIPs/zip-0818-bridge-pq-only-profile.md) | Bridge PQ-Only Profile — Zoo mirror of HIP-0103 | Standards Track | Draft | - | - | - |
| [ZIP-0819](./ZIPs/zip-0819-governance-upgrade-keys.md) | Governance / Upgrade Keys — Zoo mirror of HIP-0098 | Standards Track | Draft | - | - | - |
| [ZIP-0820](./ZIPs/zip-0820-contract-auth-via-zchain-proof.md) | Contract Auth via Z-Chain Proof — Zoo mirror of HIP-0104 | Standards Track | Draft | - | - | - |
| [ZIP-0821](./ZIPs/zip-0821-multi-client-protocol-interoperability-vm-abi-and-conformance.md) | Multi-Client Protocol Interoperability, VM ABI, and Confo... | Standards Track | Draft | partial | partial | partial |
| [ZIP-0822](./ZIPs/zip-0822-tri-network-co-validation-poai-and-pq-public-goods.md) | Tri-Network Co-Validation, Shared Open AI Mining (PoAI), ... | Standards Track | Draft | partial | partial | partial |
| [ZIP-0823](./ZIPs/zip-0823-unified-pq-quasar-ha-zapdb-and-production-standard.md) | Unified Post-Quantum Transport, Quasar HA, ZapDB Storage,... | Standards Track | Final | shipped | partial | partial |
| [ZIP-0824](./ZIPs/zip-0824-post-quantum-native-bitcoin-zbtc-p2qrh.md) | Post-Quantum Native Bitcoin (BIP-360 P2QRH) for ZBTC and ... | Standards Track | Draft | - | - | - |
| [ZIP-0901](./ZIPs/zip-0901-beluga-l3-thinking-chain-architecture.md) | Beluga L3 Thinking-Chain Architecture | Standards Track | Draft | partial | - | - |
| [ZIP-0902](./ZIPs/zip-0902-proof-of-thought-receipts-on-zoo.md) | Proof-of-Thought Receipts on Zoo | Standards Track | Draft | none | - | - |
## ZIP Process

Write the ZIP, open a pull request, take review, land it. A ZIP is born `Draft`
and stays there until someone can point at the code.

### Status

A ZIP's `status:` frontmatter is the only place its status is recorded. The
table above and the pages on [zips.zoo.ngo](https://zips.zoo.ngo) are derived
from it. Three values, each meaning one thing:

| Status | Meaning |
|:-------|:--------|
| `Draft` | Proposed. No implementation, or the ZIP describes an experiment rather than a shipped system. |
| `Final` | The thing the ZIP specifies exists in code, and `repository:` names where. |
| `Living` | Never finalises. Policy, registries and indexes that are amended as the ecosystem moves. |

Zoo Labs Foundation is a research network, so `Draft` is an ordinary resting
place, not a failure — a proposal describing an experiment belongs there for as
long as it is an experiment. Do not move a ZIP to `Final` without naming the
code, and do not leave a ZIP at `Final` once the code it named has gone.

Earlier revisions of this repository used `Active`, `Review`, `Implemented`,
`Proposed`, `Accepted` and `Superseded` as well. `Active` on a registry became
`Living`; `Active` on a completed adoption became `Final`; the rest were never
carried by a ZIP. A superseded ZIP is deleted rather than tombstoned — the
successor carries what mattered.

### Index

`scripts/index.py` reads the ZIP frontmatter and rewrites the table above. It
refuses to write when a ZIP has no frontmatter, carries a status outside the
three values, disagrees with its own filename, shares a number with another ZIP,
`requires:` a ZIP that does not exist, or when the corpus has shrunk below the
floor recorded in the script. CI runs `scripts/index.py --check`.

## Types of ZIPs

- **Standards Track**: Technical changes affecting Zoo
  - Core: Blockchain, consensus, AI models
  - DeFi: Financial protocols and mechanisms
  - Gaming: GameFi and metaverse features
  - ZRC (Zoo Request for Comments): Token and NFT standards
- **Meta**: Process proposals
- **Informational**: Guidelines and best practices

## Resources

- 🌐 **Website**: [zoo.ngo](https://zoo.ngo) - Zoo Labs Foundation (501c3 non-profit)
- 🤖 **AI Chat**: [ai.zoo.ngo](https://ai.zoo.ngo) - Chat with Zoo AI agents
- 🏋️ **Training Library**: [gym.zoo.ngo](https://gym.zoo.ngo) - Decentralized AI training network
- ⛓️ **Blockchain**: [zoo.network](https://zoo.network) - Zoo blockchain explorer
- 📊 **Models**: [zenlm.ai](https://zenlm.ai) - Zen model family documentation
- 📥 **Model Downloads**: [huggingface.co/zenlm](https://huggingface.co/zenlm) - Pre-trained models
- 📄 **Research Papers**: [github.com/zooai/papers](https://github.com/zooai/papers) - Academic publications
- 💬 **Contact**: foundation@zoo.ai

## Public Goods Innovations (78 Contributions)

Zoo Labs Foundation has contributed **78 innovations** permanently granted to humanity:

| Category | Contributions | Highlights |
|----------|---------------|------------|
| **Zen LLM Family** | 18 | 600M-480B frontier models, Qwen3+ based |
| **DeSci Infrastructure** | 12 | Research ledger, peer review DAO, datasets |
| **PoAI Consensus** | 8 | Proof of AI, verifiable inference |
| **Training Infrastructure** | 10 | 3D parallelism, mixed precision, curriculum |
| **Inference Serving** | 8 | PagedAttention, speculative decoding |
| **Safety & Alignment** | 9 | Constitutional AI, RLHF, red teaming |
| **Datasets** | 7 | Zen-Instruct, Zen-Code, Zen-Math |
| **Benchmarks** | 6 | ZenBench, ZenCode-Eval, ZenSafety-Eval |

**All innovations are public domain (CC0)** - free to use, modify, and commercialize.

See **[INNOVATIONS.md](./INNOVATIONS.md)** for complete documentation.
See **[PUBLIC-GOODS-NOTICE.md](./PUBLIC-GOODS-NOTICE.md)** for legal grant.

## License

All ZIPs are released under CC0 1.0 Universal Public Domain Dedication.

---

<div align="center">
  <strong>Democratizing AI through decentralized training and open source frontier models.</strong>
  <br>
  <em>Zoo Labs Foundation - Building collective intelligence for everyone.</em>
</div>
