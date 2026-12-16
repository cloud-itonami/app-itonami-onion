export const REPO_FULL_NAME = "cloud-itonami/app-itonami-onion" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-onion-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamionionontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOnion" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Onion Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami dark-web intelligence platform covering Hermes profiles, Kotoba artifacts, Murakumo edge tiers, Hyakka source scouting, and WASM onion modules." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiOnionOntologyToRepositoryAnchor",
    "fromObject": "HermesProfile",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiOnionOntologyToCanonicalParent",
    "fromObject": "HermesProfile",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 53 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-onion-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HermesProfile": "entityId",
  "HermesSkill": "entityId",
  "KotobaArtifact": "entityId",
  "MurakumoTier": "entityId",
  "HyakkaSourceScout": "entityId",
  "WasmModule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-hermes-profile": {
    "objectType": "HermesProfile",
    "primaryKey": "entityId"
  },
  "deploy-wasm-module": {
    "objectType": "WasmModule",
    "primaryKey": "entityId"
  },
  "migrate-skill-to-kotoba": {
    "objectType": "HermesSkill",
    "primaryKey": "entityId"
  },
  "provision-murakumo-tier": {
    "objectType": "MurakumoTier",
    "primaryKey": "entityId"
  },
  "qualify-hyakka-source": {
    "objectType": "HyakkaSourceScout",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
