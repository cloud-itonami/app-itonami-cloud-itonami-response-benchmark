import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAggregateResponseTime {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    p99ResponseHours: {
      displayName: 'P99ResponseHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sampleSize: {
      displayName: 'SampleSize';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sectorCode: {
      displayName: 'SectorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedId: {
      displayName: 'SeedId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    thresholdId: {
      displayName: 'ThresholdId';
      multiplicity: false;
      nullable: true;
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
   * Marks a country-sector cell as published, making its aggregate p99 response time available for comparison.
   */
  export interface Params {
    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measurementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly p99ResponseHours: ActionParam.PrimitiveType<'double'>;

    readonly sampleSize?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sectorCode: ActionParam.PrimitiveType<'string'>;

    readonly seedId?: ActionParam.PrimitiveType<'string'> | null;

    readonly thresholdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a country-sector cell as published, making its aggregate p99 response time available for comparison.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAggregateResponseTime.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAggregateResponseTime.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a country-sector cell as published, making its aggregate p99 response time available for comparison.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [measurementId]
 * @param {ActionParam.PrimitiveType<"double">} p99ResponseHours
 * @param {ActionParam.PrimitiveType<"integer">} [sampleSize]
 * @param {ActionParam.PrimitiveType<"string">} sectorCode
 * @param {ActionParam.PrimitiveType<"string">} [seedId]
 * @param {ActionParam.PrimitiveType<"string">} [thresholdId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishAggregateResponseTime extends ActionDefinition<publishAggregateResponseTime.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAggregateResponseTime';
    description: 'Marks a country-sector cell as published, making its aggregate p99 response time available for comparison.';
    displayName: 'Publish Aggregate Response Time';
    modifiedEntities: {
      CountrySectorCell: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAggregateResponseTime.ParamsDefinition;
    rid: 'ri.action.publish-aggregate-response-time';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-aggregate-response-time';

    signatures: publishAggregateResponseTime.Signatures;
  };
  apiName: 'publishAggregateResponseTime';
  type: 'action';
  unsanitizedApiName: 'publish-aggregate-response-time';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAggregateResponseTime: publishAggregateResponseTime = {
  apiName: 'publishAggregateResponseTime',
  type: 'action',
  unsanitizedApiName: 'publish-aggregate-response-time',
  osdkMetadata: $osdkMetadata,
};
