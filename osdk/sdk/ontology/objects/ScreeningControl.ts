import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BenchmarkMeasurement } from './BenchmarkMeasurement.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ScreeningControl {
  export type PropertyKeys =
    | 'averageLatencyHours'
    | 'controlId'
    | 'controlName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'maxLatencyHours'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly measurements: BenchmarkMeasurement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AverageLatencyHours'
     */
    readonly averageLatencyHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ControlId'
     */
    readonly controlId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ControlName'
     */
    readonly controlName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxLatencyHours'
     */
    readonly maxLatencyHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ScreeningControl, ScreeningControl.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScreeningControl.Props = keyof ScreeningControl.Props,
  > = $Osdk.Instance<ScreeningControl, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScreeningControl.Props = keyof ScreeningControl.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ScreeningControl extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ScreeningControl';
  primaryKeyApiName: 'controlId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ScreeningControl.ObjectSet;
    props: ScreeningControl.Props;
    linksType: ScreeningControl.Links;
    strictProps: ScreeningControl.StrictProps;
    requiredProps: 'controlId';
    apiName: 'ScreeningControl';
    description: "A bank's screening control that fires during a transfer window, measured for response latency and effectiveness.";
    displayName: 'Screening Control';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      measurements: $ObjectMetadata.Link<BenchmarkMeasurement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'controlId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AverageLatencyHours'
       */
      averageLatencyHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ControlId'
       */
      controlId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ControlName'
       */
      controlName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxLatencyHours'
       */
      maxLatencyHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ScreeningControl';
    status: 'ACTIVE';
    titleProperty: 'controlId';
    type: 'object';
    visibility: undefined;
  };
}

export const ScreeningControl = {
  type: 'object',
  apiName: 'ScreeningControl',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'controlId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ScreeningControl',
  },
} satisfies ScreeningControl & { internalDoNotUseMetadata: { rid: string } } as ScreeningControl;
