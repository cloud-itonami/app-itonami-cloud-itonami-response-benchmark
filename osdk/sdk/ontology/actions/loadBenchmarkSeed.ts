import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace loadBenchmarkSeed {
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
    entryCount: {
      displayName: 'EntryCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isLoaded: {
      displayName: 'IsLoaded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    loadedAt: {
      displayName: 'LoadedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    seedId: {
      displayName: 'SeedId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedVersion: {
      displayName: 'SeedVersion';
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
   * Loads seed data from resources/response-benchmark-seed.edn into the ontology.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLoaded: ActionParam.PrimitiveType<'boolean'>;

    readonly loadedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly seedId: ActionParam.PrimitiveType<'string'>;

    readonly seedVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Loads seed data from resources/response-benchmark-seed.edn into the ontology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: loadBenchmarkSeed.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<loadBenchmarkSeed.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Loads seed data from resources/response-benchmark-seed.edn into the ontology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entryCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isLoaded
 * @param {ActionParam.PrimitiveType<"timestamp">} [loadedAt]
 * @param {ActionParam.PrimitiveType<"string">} seedId
 * @param {ActionParam.PrimitiveType<"string">} seedVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface loadBenchmarkSeed extends ActionDefinition<loadBenchmarkSeed.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'loadBenchmarkSeed';
    description: 'Loads seed data from resources/response-benchmark-seed.edn into the ontology.';
    displayName: 'Load Benchmark Seed';
    modifiedEntities: {
      BenchmarkSeed: {
        created: true;
        modified: false;
      };
    };
    parameters: loadBenchmarkSeed.ParamsDefinition;
    rid: 'ri.action.load-benchmark-seed';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'load-benchmark-seed';

    signatures: loadBenchmarkSeed.Signatures;
  };
  apiName: 'loadBenchmarkSeed';
  type: 'action';
  unsanitizedApiName: 'load-benchmark-seed';
  osdkMetadata: typeof $osdkMetadata;
}

export const loadBenchmarkSeed: loadBenchmarkSeed = {
  apiName: 'loadBenchmarkSeed',
  type: 'action',
  unsanitizedApiName: 'load-benchmark-seed',
  osdkMetadata: $osdkMetadata,
};
