import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CountrySectorCell } from './CountrySectorCell.js';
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

export namespace BenchmarkSeed {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entryCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'isLoaded'
    | 'loadedAt'
    | 'seedId'
    | 'seedVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cells: CountrySectorCell.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EntryCount'
     */
    readonly entryCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsLoaded'
     */
    readonly isLoaded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoadedAt'
     */
    readonly loadedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeedId'
     */
    readonly seedId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SeedVersion'
     */
    readonly seedVersion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BenchmarkSeed, BenchmarkSeed.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BenchmarkSeed.Props = keyof BenchmarkSeed.Props,
  > = $Osdk.Instance<BenchmarkSeed, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BenchmarkSeed.Props = keyof BenchmarkSeed.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BenchmarkSeed extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BenchmarkSeed';
  primaryKeyApiName: 'seedId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BenchmarkSeed.ObjectSet;
    props: BenchmarkSeed.Props;
    linksType: BenchmarkSeed.Links;
    strictProps: BenchmarkSeed.StrictProps;
    requiredProps: 'seedId';
    apiName: 'BenchmarkSeed';
    description: 'Initial seed data loaded from resources/response-benchmark-seed.edn to bootstrap the benchmark library.';
    displayName: 'Benchmark Seed';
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
      cells: $ObjectMetadata.Link<CountrySectorCell, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'seedId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EntryCount'
       */
      entryCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsLoaded'
       */
      isLoaded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoadedAt'
       */
      loadedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeedId'
       */
      seedId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeedVersion'
       */
      seedVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BenchmarkSeed';
    status: 'ACTIVE';
    titleProperty: 'seedId';
    type: 'object';
    visibility: undefined;
  };
}

export const BenchmarkSeed = {
  type: 'object',
  apiName: 'BenchmarkSeed',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'seedId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BenchmarkSeed',
  },
} satisfies BenchmarkSeed & { internalDoNotUseMetadata: { rid: string } } as BenchmarkSeed;
