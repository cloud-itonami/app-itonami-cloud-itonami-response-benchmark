import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateSufficiencyThreshold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimRatePercent: {
      displayName: 'ClaimRatePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isSatisfied: {
      displayName: 'IsSatisfied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requiredCompanyYears: {
      displayName: 'RequiredCompanyYears';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    thresholdId: {
      displayName: 'ThresholdId';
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
   * Recomputes whether current data satisfies the statistical sufficiency threshold for a given claim rate.
   */
  export interface Params {
    readonly claimRatePercent: ActionParam.PrimitiveType<'double'>;

    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSatisfied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requiredCompanyYears: ActionParam.PrimitiveType<'integer'>;

    readonly thresholdId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recomputes whether current data satisfies the statistical sufficiency threshold for a given claim rate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateSufficiencyThreshold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateSufficiencyThreshold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recomputes whether current data satisfies the statistical sufficiency threshold for a given claim rate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} claimRatePercent
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSatisfied]
 * @param {ActionParam.PrimitiveType<"integer">} requiredCompanyYears
 * @param {ActionParam.PrimitiveType<"string">} thresholdId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateSufficiencyThreshold extends ActionDefinition<evaluateSufficiencyThreshold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateSufficiencyThreshold';
    description: 'Recomputes whether current data satisfies the statistical sufficiency threshold for a given claim rate.';
    displayName: 'Evaluate Sufficiency Threshold';
    modifiedEntities: {
      StatisticalSufficiencyThreshold: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateSufficiencyThreshold.ParamsDefinition;
    rid: 'ri.action.evaluate-sufficiency-threshold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-sufficiency-threshold';

    signatures: evaluateSufficiencyThreshold.Signatures;
  };
  apiName: 'evaluateSufficiencyThreshold';
  type: 'action';
  unsanitizedApiName: 'evaluate-sufficiency-threshold';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateSufficiencyThreshold: evaluateSufficiencyThreshold = {
  apiName: 'evaluateSufficiencyThreshold',
  type: 'action',
  unsanitizedApiName: 'evaluate-sufficiency-threshold',
  osdkMetadata: $osdkMetadata,
};
