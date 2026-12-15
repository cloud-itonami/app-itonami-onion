import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace qualifyHyakkaSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    qualificationStatus: {
      displayName: 'QualificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runCompletedAt: {
      displayName: 'RunCompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runStartedAt: {
      displayName: 'RunStartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scoutType: {
      displayName: 'ScoutType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
  };

  /**
   * Updates qualificationStatus of a Hyakka source-scout run record to qualified or rejected based on scout evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly qualificationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly runCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly runStartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scoutType: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates qualificationStatus of a Hyakka source-scout run record to qualified or rejected based on scout evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: qualifyHyakkaSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<qualifyHyakkaSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates qualificationStatus of a Hyakka source-scout run record to qualified or rejected based on scout evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [qualificationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [runCompletedAt]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} [runStartedAt]
 * @param {ActionParam.PrimitiveType<"string">} scoutType
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface qualifyHyakkaSource extends ActionDefinition<qualifyHyakkaSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifyHyakkaSource';
    description: 'Updates qualificationStatus of a Hyakka source-scout run record to qualified or rejected based on scout evaluation.';
    displayName: 'Qualify Hyakka Source';
    modifiedEntities: {
      HyakkaSourceScout: {
        created: true;
        modified: false;
      };
    };
    parameters: qualifyHyakkaSource.ParamsDefinition;
    rid: 'ri.action.qualify-hyakka-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'qualify-hyakka-source';

    signatures: qualifyHyakkaSource.Signatures;
  };
  apiName: 'qualifyHyakkaSource';
  type: 'action';
  unsanitizedApiName: 'qualify-hyakka-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const qualifyHyakkaSource: qualifyHyakkaSource = {
  apiName: 'qualifyHyakkaSource',
  type: 'action',
  unsanitizedApiName: 'qualify-hyakka-source',
  osdkMetadata: $osdkMetadata,
};
