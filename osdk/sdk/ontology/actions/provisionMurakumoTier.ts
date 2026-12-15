import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionMurakumoTier {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidentialityLevel: {
      displayName: 'ConfidentialityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastProvisionedAt: {
      displayName: 'LastProvisionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tierName: {
      displayName: 'TierName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    worktreeCatalogPath: {
      displayName: 'WorktreeCatalogPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates nodeCount and lastProvisionedAt for a Murakumo edge-ring tier, triggering edge-node allocation.
   */
  export interface Params {
    readonly confidentialityLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastProvisionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tierName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly worktreeCatalogPath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates nodeCount and lastProvisionedAt for a Murakumo edge-ring tier, triggering edge-node allocation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionMurakumoTier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionMurakumoTier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates nodeCount and lastProvisionedAt for a Murakumo edge-ring tier, triggering edge-node allocation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} confidentialityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastProvisionedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [nodeCount]
 * @param {ActionParam.PrimitiveType<"string">} tierName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} worktreeCatalogPath
 */
export interface provisionMurakumoTier extends ActionDefinition<provisionMurakumoTier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionMurakumoTier';
    description: 'Updates nodeCount and lastProvisionedAt for a Murakumo edge-ring tier, triggering edge-node allocation.';
    displayName: 'Provision Murakumo Tier';
    modifiedEntities: {
      MurakumoTier: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionMurakumoTier.ParamsDefinition;
    rid: 'ri.action.provision-murakumo-tier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-murakumo-tier';

    signatures: provisionMurakumoTier.Signatures;
  };
  apiName: 'provisionMurakumoTier';
  type: 'action';
  unsanitizedApiName: 'provision-murakumo-tier';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionMurakumoTier: provisionMurakumoTier = {
  apiName: 'provisionMurakumoTier',
  type: 'action',
  unsanitizedApiName: 'provision-murakumo-tier',
  osdkMetadata: $osdkMetadata,
};
