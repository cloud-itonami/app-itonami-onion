import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace migrateSkillToKotoba {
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
    isMigrated: {
      displayName: 'IsMigrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMigratedAt: {
      displayName: 'LastMigratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    referenceCount: {
      displayName: 'ReferenceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    skillMdPath: {
      displayName: 'SkillMdPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    skillName: {
      displayName: 'SkillName';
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
   * Marks a Hermes skill as migrated to Kotoba S-form, sets isMigrated to true, and records the migration timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMigrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMigratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly referenceCount: ActionParam.PrimitiveType<'integer'>;

    readonly skillMdPath: ActionParam.PrimitiveType<'string'>;

    readonly skillName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a Hermes skill as migrated to Kotoba S-form, sets isMigrated to true, and records the migration timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: migrateSkillToKotoba.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<migrateSkillToKotoba.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a Hermes skill as migrated to Kotoba S-form, sets isMigrated to true, and records the migration timestamp.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isMigrated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMigratedAt]
 * @param {ActionParam.PrimitiveType<"integer">} referenceCount
 * @param {ActionParam.PrimitiveType<"string">} skillMdPath
 * @param {ActionParam.PrimitiveType<"string">} skillName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface migrateSkillToKotoba extends ActionDefinition<migrateSkillToKotoba.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'migrateSkillToKotoba';
    description: 'Marks a Hermes skill as migrated to Kotoba S-form, sets isMigrated to true, and records the migration timestamp.';
    displayName: 'Migrate Skill to Kotoba S-Form';
    modifiedEntities: {
      HermesSkill: {
        created: true;
        modified: false;
      };
    };
    parameters: migrateSkillToKotoba.ParamsDefinition;
    rid: 'ri.action.migrate-skill-to-kotoba';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'migrate-skill-to-kotoba';

    signatures: migrateSkillToKotoba.Signatures;
  };
  apiName: 'migrateSkillToKotoba';
  type: 'action';
  unsanitizedApiName: 'migrate-skill-to-kotoba';
  osdkMetadata: typeof $osdkMetadata;
}

export const migrateSkillToKotoba: migrateSkillToKotoba = {
  apiName: 'migrateSkillToKotoba',
  type: 'action',
  unsanitizedApiName: 'migrate-skill-to-kotoba',
  osdkMetadata: $osdkMetadata,
};
