import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployWasmModule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildToolchain: {
      displayName: 'BuildToolchain';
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
    lastDeployedAt: {
      displayName: 'LastDeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    moduleName: {
      displayName: 'ModuleName';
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
    wranglerConfigPath: {
      displayName: 'WranglerConfigPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    xrpcRouterEnabled: {
      displayName: 'XrpcRouterEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Records lastDeployedAt timestamp and triggers Wrangler deployment for a WASM module to the edge runtime.
   */
  export interface Params {
    readonly buildToolchain: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastDeployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly moduleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wranglerConfigPath: ActionParam.PrimitiveType<'string'>;

    readonly xrpcRouterEnabled?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records lastDeployedAt timestamp and triggers Wrangler deployment for a WASM module to the edge runtime.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployWasmModule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployWasmModule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records lastDeployedAt timestamp and triggers Wrangler deployment for a WASM module to the edge runtime.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildToolchain
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployedAt]
 * @param {ActionParam.PrimitiveType<"string">} moduleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wranglerConfigPath
 * @param {ActionParam.PrimitiveType<"boolean">} [xrpcRouterEnabled]
 */
export interface deployWasmModule extends ActionDefinition<deployWasmModule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployWasmModule';
    description: 'Records lastDeployedAt timestamp and triggers Wrangler deployment for a WASM module to the edge runtime.';
    displayName: 'Deploy WASM Module';
    modifiedEntities: {
      WasmModule: {
        created: true;
        modified: false;
      };
    };
    parameters: deployWasmModule.ParamsDefinition;
    rid: 'ri.action.deploy-wasm-module';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-wasm-module';

    signatures: deployWasmModule.Signatures;
  };
  apiName: 'deployWasmModule';
  type: 'action';
  unsanitizedApiName: 'deploy-wasm-module';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployWasmModule: deployWasmModule = {
  apiName: 'deployWasmModule',
  type: 'action',
  unsanitizedApiName: 'deploy-wasm-module',
  osdkMetadata: $osdkMetadata,
};
