export const REPO_FULL_NAME = "cloud-itonami/app-itonami-onion" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-onion-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamionionontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOnion" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Onion Domain Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami dark-web intelligence platform covering Hermes agent profiles, Kotoba S-form artifacts, Murakumo edge-ring tiers, and Hyakka source-scouting pipelines." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  },
  "deploy-wasm-module": {
    "objectType": "WasmModule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
