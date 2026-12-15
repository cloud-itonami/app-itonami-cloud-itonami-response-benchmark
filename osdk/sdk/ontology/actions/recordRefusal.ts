import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordRefusal {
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
    isAggregateOnly: {
      displayName: 'IsAggregateOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    refusalId: {
      displayName: 'RefusalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refusalReason: {
      displayName: 'RefusalReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refusedMeasurementId: {
      displayName: 'RefusedMeasurementId';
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
   * Documents a refusal to publish or disaggregate a measurement, preserving the aggregate-only posture.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAggregateOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly refusalId: ActionParam.PrimitiveType<'string'>;

    readonly refusalReason: ActionParam.PrimitiveType<'string'>;

    readonly refusedMeasurementId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Documents a refusal to publish or disaggregate a measurement, preserving the aggregate-only posture.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordRefusal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordRefusal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Documents a refusal to publish or disaggregate a measurement, preserving the aggregate-only posture.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAggregateOnly
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} refusalId
 * @param {ActionParam.PrimitiveType<"string">} refusalReason
 * @param {ActionParam.PrimitiveType<"string">} refusedMeasurementId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordRefusal extends ActionDefinition<recordRefusal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRefusal';
    description: 'Documents a refusal to publish or disaggregate a measurement, preserving the aggregate-only posture.';
    displayName: 'Record Refusal';
    modifiedEntities: {
      RefusalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordRefusal.ParamsDefinition;
    rid: 'ri.action.record-refusal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-refusal';

    signatures: recordRefusal.Signatures;
  };
  apiName: 'recordRefusal';
  type: 'action';
  unsanitizedApiName: 'record-refusal';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordRefusal: recordRefusal = {
  apiName: 'recordRefusal',
  type: 'action',
  unsanitizedApiName: 'record-refusal',
  osdkMetadata: $osdkMetadata,
};
