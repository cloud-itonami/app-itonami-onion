<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-onion — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-onion-v1`
- **Display Name**: Itonami Onion Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiOnionOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiOnionOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 53 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HermesProfile` (PK: `entityId`) — A Hermes agent profile that defines autonomous skill execution policies and SOUL directives for the Itonami fleet.
- `HermesSkill` (PK: `entityId`) — A discrete skill unit within a Hermes profile, encapsulating autonomous task execution logic and reference documentation.
- `KotobaArtifact` (PK: `entityId`) — A Kotoba S-form specification artifact used for ontology definitions, capability extensions, and JVM render ports.
- `MurakumoTier` (PK: `entityId`) — A tiered edge-computing node in the Murakumo ring supporting confidential inference and worktree-git catalog operations.
- `HyakkaSourceScout` (PK: `entityId`) — A scouting record tracking discovery of dark-web sources, sitelinks, and Wikidata class mappings for intelligence enrichment.
- `WasmModule` (PK: `entityId`) — A compiled WebAssembly module built from ClojureScript/Kotoba sources for onion-layer crawl execution.
