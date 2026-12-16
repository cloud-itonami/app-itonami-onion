import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHermesProfile = defineObject({
  apiName: "HermesProfile",
  displayName: "Hermes Profile",
  pluralDisplayName: "Hermes Profiles",
  description: "A Hermes agent profile that defines autonomous skill execution policies and SOUL directives for the Itonami fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    soulDirective: str(),
    active: bool(),
    lastActivatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesSkill = defineObject({
  apiName: "HermesSkill",
  displayName: "Hermes Skill",
  pluralDisplayName: "Hermes Skills",
  description: "A discrete skill unit within a Hermes profile, encapsulating autonomous task execution logic and reference documentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skillName: str(),
    skillCategory: str(),
    kotobaMigrated: bool(),
    lastRunAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaArtifact = defineObject({
  apiName: "KotobaArtifact",
  displayName: "Kotoba Artifact",
  pluralDisplayName: "Kotoba Artifacts",
  description: "A Kotoba S-form specification artifact used for ontology definitions, capability extensions, and JVM render ports.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    artifactType: str(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoTier = defineObject({
  apiName: "MurakumoTier",
  displayName: "Murakumo Edge Tier",
  pluralDisplayName: "Murakumo Edge Tiers",
  description: "A tiered edge-computing node in the Murakumo ring supporting confidential inference and worktree-git catalog operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tierName: str(),
    tierLevel: int(),
    confidentialInferenceEnabled: bool(),
    provisionedAt: ts(),
    hostname: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHyakkaSourceScout = defineObject({
  apiName: "HyakkaSourceScout",
  displayName: "Hyakka Source Scout",
  pluralDisplayName: "Hyakka Source Scouts",
  description: "A scouting record tracking discovery of dark-web sources, sitelinks, and Wikidata class mappings for intelligence enrichment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    scoutType: str(),
    qualificationScore: dbl(),
    runRecordId: str(),
    discoveredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmModule = defineObject({
  apiName: "WasmModule",
  displayName: "WASM Module",
  pluralDisplayName: "WASM Modules",
  description: "A compiled WebAssembly module built from ClojureScript/Kotoba sources for onion-layer crawl execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    buildVersion: str(),
    deployed: bool(),
    kotodamaDigest: str(),
    deployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "profile",
      displayName: "profile",
      pluralDisplayName: "profile",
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

export const linkTierHostsModule = defineLink({
  apiName: "tierHostsModule",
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

export const linkArtifactQualifiesModule = defineLink({
  apiName: "artifactQualifiesModule",
  one: {
    object: objKotobaArtifact,
    metadata: {
      apiName: "qualifiedModules",
      displayName: "qualifiedModules",
      pluralDisplayName: "qualifiedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmModule,
    metadata: {
      apiName: "qualifyingArtifact",
      displayName: "qualifyingArtifact",
      pluralDisplayName: "qualifyingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiOnionOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiOnionOntologyGovernedRecords",
      displayName: "itonamiOnionOntologyGovernedRecords",
      pluralDisplayName: "itonamiOnionOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHermesProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiOnionOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiOnionOntologyDomainItems",
      displayName: "itonamiOnionOntologyDomainItems",
      pluralDisplayName: "itonamiOnionOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHermesProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateHermesProfile = defineCreateObjectAction({
  objectType: objHermesProfile,
  apiName: "activate-hermes-profile",
  displayName: "Activate Hermes Profile",
  description: "Activates a Hermes profile in the fleet, updating lastActivatedAt and setting active=true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    soulDirective: reqStr(),
    active: reqBool(),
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
  description: "Deploys a compiled WASM module to the specified Murakumo tier, recording deployment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    buildVersion: reqStr(),
    deployed: reqBool(),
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
  displayName: "Migrate Skill to Kotoba",
  description: "Marks a Hermes skill as migrated to Kotoba S-form and links it to the corresponding Kotoba artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skillName: reqStr(),
    skillCategory: reqStr(),
    kotobaMigrated: reqBool(),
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
  description: "Provisions a new edge-computing tier in the Murakumo ring with confidential inference configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tierName: reqStr(),
    tierLevel: reqInt(),
    confidentialInferenceEnabled: reqBool(),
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
  description: "Updates the qualification score and run record for a discovered dark-web source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    scoutType: reqStr(),
    qualificationScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
