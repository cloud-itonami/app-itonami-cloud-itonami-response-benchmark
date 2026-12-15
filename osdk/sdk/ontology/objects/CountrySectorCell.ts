import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BenchmarkMeasurement } from './BenchmarkMeasurement.js';
import type { StatisticalSufficiencyThreshold } from './StatisticalSufficiencyThreshold.js';
import type { BenchmarkSeed } from './BenchmarkSeed.js';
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

export namespace CountrySectorCell {
  export type PropertyKeys =
    | 'cellId'
    | 'countryCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublished'
    | 'measurementId'
    | 'p99ResponseHours'
    | 'sampleSize'
    | 'sectorCode'
    | 'seedId'
    | 'thresholdId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cell: $SingleLinkAccessor<BenchmarkMeasurement>;
    readonly cellRef3: $SingleLinkAccessor<StatisticalSufficiencyThreshold>;
    readonly seed: $SingleLinkAccessor<BenchmarkSeed>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CountryCode'
     */
    readonly countryCode: $PropType['string'] | undefined;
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
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementId'
     */
    readonly measurementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'P99ResponseHours'
     */
    readonly p99ResponseHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SampleSize'
     */
    readonly sampleSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorCode'
     */
    readonly sectorCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeedId'
     */
    readonly seedId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThresholdId'
     */
    readonly thresholdId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CountrySectorCell, CountrySectorCell.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CountrySectorCell.Props = keyof CountrySectorCell.Props,
  > = $Osdk.Instance<CountrySectorCell, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CountrySectorCell.Props = keyof CountrySectorCell.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CountrySectorCell extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CountrySectorCell';
  primaryKeyApiName: 'cellId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CountrySectorCell.ObjectSet;
    props: CountrySectorCell.Props;
    linksType: CountrySectorCell.Links;
    strictProps: CountrySectorCell.StrictProps;
    requiredProps: 'cellId';
    apiName: 'CountrySectorCell';
    description: 'A granularity cell defined by a country and economic sector, used as the aggregation unit for response-time benchmarks.';
    displayName: 'Country-Sector Cell';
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
      cell: $ObjectMetadata.Link<BenchmarkMeasurement, false>;
      cellRef3: $ObjectMetadata.Link<StatisticalSufficiencyThreshold, false>;
      seed: $ObjectMetadata.Link<BenchmarkSeed, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cellId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CountryCode'
       */
      countryCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementId'
       */
      measurementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'P99ResponseHours'
       */
      p99ResponseHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleSize'
       */
      sampleSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorCode'
       */
      sectorCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeedId'
       */
      seedId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThresholdId'
       */
      thresholdId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CountrySectorCell';
    status: 'ACTIVE';
    titleProperty: 'cellId';
    type: 'object';
    visibility: undefined;
  };
}

export const CountrySectorCell = {
  type: 'object',
  apiName: 'CountrySectorCell',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cellId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CountrySectorCell',
  },
} satisfies CountrySectorCell & { internalDoNotUseMetadata: { rid: string } } as CountrySectorCell;
