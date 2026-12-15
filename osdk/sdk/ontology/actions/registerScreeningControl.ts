import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerScreeningControl {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    averageLatencyHours: {
      displayName: 'AverageLatencyHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    controlId: {
      displayName: 'ControlId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    controlName: {
      displayName: 'ControlName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxLatencyHours: {
      displayName: 'MaxLatencyHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Registers a new screening control for tracking response latency and effectiveness.
   */
  export interface Params {
    readonly averageLatencyHours: ActionParam.PrimitiveType<'double'>;

    readonly controlId: ActionParam.PrimitiveType<'string'>;

    readonly controlName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxLatencyHours: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new screening control for tracking response latency and effectiveness.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerScreeningControl.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerScreeningControl.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new screening control for tracking response latency and effectiveness.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} averageLatencyHours
 * @param {ActionParam.PrimitiveType<"string">} controlId
 * @param {ActionParam.PrimitiveType<"string">} controlName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} maxLatencyHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerScreeningControl extends ActionDefinition<registerScreeningControl.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerScreeningControl';
    description: 'Registers a new screening control for tracking response latency and effectiveness.';
    displayName: 'Register Screening Control';
    modifiedEntities: {
      ScreeningControl: {
        created: true;
        modified: false;
      };
    };
    parameters: registerScreeningControl.ParamsDefinition;
    rid: 'ri.action.register-screening-control';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-screening-control';

    signatures: registerScreeningControl.Signatures;
  };
  apiName: 'registerScreeningControl';
  type: 'action';
  unsanitizedApiName: 'register-screening-control';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerScreeningControl: registerScreeningControl = {
  apiName: 'registerScreeningControl',
  type: 'action',
  unsanitizedApiName: 'register-screening-control',
  osdkMetadata: $osdkMetadata,
};
