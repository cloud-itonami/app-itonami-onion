import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-onion under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHermesProfile = defineObject({
  apiName: "HermesProfile",
  displayName: "Hermes Agent Profile",
  pluralDisplayName: "Hermes Agent Profiles",
  description: "A Hermes autonomous-agent profile that defines a skill set, SOUL directive, and operational configuration for a specific mission domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    soulDirective: str(),
    configYamlPath: str(),
    profileYamlPath: str(),
    isActive: bool(),
    lastActivatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesSkill = defineObject({
  apiName: "HermesSkill",
  displayName: "Hermes Skill",
  pluralDisplayName: "Hermes Skills",
  description: "A discrete skill module within a Hermes profile, containing a SKILL.md definition and optional reference documents.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skillName: str(),
    skillMdPath: str(),
    referenceCount: int(),
    isMigrated: bool(),
    lastMigratedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaArtifact = defineObject({
  apiName: "KotobaArtifact",
  displayName: "Kotoba S-Form Artifact",
  pluralDisplayName: "Kotoba S-Form Artifacts",
  description: "A Kotoba S-form specification artifact such as a .kotoba source file, JSON-LD schema, or migration manifest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    artifactType: str(),
    filePath: str(),
    languageTarget: str(),
    isCompiled: bool(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoTier = defineObject({
  apiName: "MurakumoTier",
  displayName: "Murakumo Edge-Ring Tier",
  pluralDisplayName: "Murakumo Edge-Ring Tiers",
  description: "A tier within the Murakumo edge-ring architecture defining compute topology, confidentiality level, and worktree-git catalog scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tierName: str(),
    confidentialityLevel: str(),
    worktreeCatalogPath: str(),
    nodeCount: int(),
    lastProvisionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHyakkaSourceScout = defineObject({
  apiName: "HyakkaSourceScout",
  displayName: "Hyakka Source Scout",
  pluralDisplayName: "Hyakka Source Scouts",
  description: "A scouting run record produced by the Hyakka source-scout skill, tracking discovered dark-web sources and their qualification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    sourceUrl: str(),
    scoutType: str(),
    qualificationStatus: str(),
    runStartedAt: ts(),
    runCompletedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmModule = defineObject({
  apiName: "WasmModule",
  displayName: "WASM Module",
  pluralDisplayName: "WASM Modules",
  description: "A WebAssembly module built from Kotoba or TypeScript sources, deployed via Wrangler to the edge runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    buildToolchain: str(),
    wranglerConfigPath: str(),
    xrpcRouterEnabled: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProfileContainsSkill = defineLink({
  apiName: "profileContainsSkill",
  one: {
    object: objHermesProfile,
    metadata: {
      apiName: "skills",
      displayName: "skills",
      pluralDisplayName: "skills",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHermesSkill,
    metadata: {
      apiName: "parentProfile",
      displayName: "parentProfile",
      pluralDisplayName: "parentProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSkillProducesArtifact = defineLink({
  apiName: "skillProducesArtifact",
  one: {
    object: objHermesSkill,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaArtifact,
    metadata: {
      apiName: "producingSkill",
      displayName: "producingSkill",
      pluralDisplayName: "producingSkill",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoTierHostsModule = defineLink({
  apiName: "murakumoTierHostsModule",
  one: {
    object: objMurakumoTier,
    metadata: {
      apiName: "hostedModules",
      displayName: "hostedModules",
      pluralDisplayName: "hostedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmModule,
    metadata: {
      apiName: "hostingTier",
      displayName: "hostingTier",
      pluralDisplayName: "hostingTier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScoutRunBelongsToProfile = defineLink({
  apiName: "scoutRunBelongsToProfile",
  one: {
    object: objHermesProfile,
    metadata: {
      apiName: "scoutRuns",
      displayName: "scoutRuns",
      pluralDisplayName: "scoutRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHyakkaSourceScout,
    metadata: {
      apiName: "parentProfile",
      displayName: "parentProfile",
      pluralDisplayName: "parentProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactCompilesToModule = defineLink({
  apiName: "artifactCompilesToModule",
  one: {
    object: objKotobaArtifact,
    metadata: {
      apiName: "compiledModules",
      displayName: "compiledModules",
      pluralDisplayName: "compiledModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmModule,
    metadata: {
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionActivateHermesProfile = defineCreateObjectAction({
  objectType: objHermesProfile,
  apiName: "activate-hermes-profile",
  displayName: "Activate Hermes Profile",
  description: "Sets isActive to true and records lastActivatedAt for a Hermes agent profile, enabling its skill set in the fleet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    soulDirective: reqStr(),
    configYamlPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMigrateSkillToKotoba = defineCreateObjectAction({
  objectType: objHermesSkill,
  apiName: "migrate-skill-to-kotoba",
  displayName: "Migrate Skill to Kotoba S-Form",
  description: "Marks a Hermes skill as migrated to Kotoba S-form, sets isMigrated to true, and records the migration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skillName: reqStr(),
    skillMdPath: reqStr(),
    referenceCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionMurakumoTier = defineCreateObjectAction({
  objectType: objMurakumoTier,
  apiName: "provision-murakumo-tier",
  displayName: "Provision Murakumo Tier",
  description: "Updates nodeCount and lastProvisionedAt for a Murakumo edge-ring tier, triggering edge-node allocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tierName: reqStr(),
    confidentialityLevel: reqStr(),
    worktreeCatalogPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQualifyHyakkaSource = defineCreateObjectAction({
  objectType: objHyakkaSourceScout,
  apiName: "qualify-hyakka-source",
  displayName: "Qualify Hyakka Source",
  description: "Updates qualificationStatus of a Hyakka source-scout run record to qualified or rejected based on scout evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    sourceUrl: reqStr(),
    scoutType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWasmModule = defineCreateObjectAction({
  objectType: objWasmModule,
  apiName: "deploy-wasm-module",
  displayName: "Deploy WASM Module",
  description: "Records lastDeployedAt timestamp and triggers Wrangler deployment for a WASM module to the edge runtime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    buildToolchain: reqStr(),
    wranglerConfigPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
