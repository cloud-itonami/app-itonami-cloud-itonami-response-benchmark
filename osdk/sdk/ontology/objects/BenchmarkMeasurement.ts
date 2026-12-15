import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CountrySectorCell } from './CountrySectorCell.js';
import type { RefusalRecord } from './RefusalRecord.js';
import type { ScreeningControl } from './ScreeningControl.js';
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

export namespace BenchmarkMeasurement {
  export type PropertyKeys =
    | 'capturedAt'
    | 'controlId'
    | 'createdAt'
    | 'effectiveStrength'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isWithinWindow'
    | 'measurementId'
    | 'observedLatencyHours'
    | 'refusalId'
    | 'transferWindowHours'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly control: $SingleLinkAccessor<ScreeningControl>;
    readonly measurement: $SingleLinkAccessor<RefusalRecord>;
    readonly measurements: CountrySectorCell.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapturedAt'
     */
    readonly capturedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ControlId'
     */
    readonly controlId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveStrength'
     */
    readonly effectiveStrength: $PropType['double'] | undefined;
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
     *   display name: 'IsWithinWindow'
     */
    readonly isWithinWindow: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementId'
     */
    readonly measurementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ObservedLatencyHours'
     */
    readonly observedLatencyHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefusalId'
     */
    readonly refusalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferWindowHours'
     */
    readonly transferWindowHours: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BenchmarkMeasurement, BenchmarkMeasurement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BenchmarkMeasurement.Props = keyof BenchmarkMeasurement.Props,
  > = $Osdk.Instance<BenchmarkMeasurement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BenchmarkMeasurement.Props = keyof BenchmarkMeasurement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BenchmarkMeasurement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BenchmarkMeasurement';
  primaryKeyApiName: 'measurementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BenchmarkMeasurement.ObjectSet;
    props: BenchmarkMeasurement.Props;
    linksType: BenchmarkMeasurement.Links;
    strictProps: BenchmarkMeasurement.StrictProps;
    requiredProps: 'measurementId';
    apiName: 'BenchmarkMeasurement';
    description: 'A single observed response-time measurement for a screening control firing within a transfer window.';
    displayName: 'Benchmark Measurement';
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
      control: $ObjectMetadata.Link<ScreeningControl, false>;
      measurement: $ObjectMetadata.Link<RefusalRecord, false>;
      measurements: $ObjectMetadata.Link<CountrySectorCell, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'measurementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapturedAt'
       */
      capturedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ControlId'
       */
      controlId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveStrength'
       */
      effectiveStrength: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsWithinWindow'
       */
      isWithinWindow: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementId'
       */
      measurementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedLatencyHours'
       */
      observedLatencyHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefusalId'
       */
      refusalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferWindowHours'
       */
      transferWindowHours: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.BenchmarkMeasurement';
    status: 'ACTIVE';
    titleProperty: 'measurementId';
    type: 'object';
    visibility: undefined;
  };
}

export const BenchmarkMeasurement = {
  type: 'object',
  apiName: 'BenchmarkMeasurement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'measurementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BenchmarkMeasurement',
  },
} satisfies BenchmarkMeasurement & { internalDoNotUseMetadata: { rid: string } } as BenchmarkMeasurement;
