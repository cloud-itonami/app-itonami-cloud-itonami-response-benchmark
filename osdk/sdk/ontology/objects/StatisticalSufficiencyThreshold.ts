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

export namespace StatisticalSufficiencyThreshold {
  export type PropertyKeys =
    | 'claimRatePercent'
    | 'confidenceLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSatisfied'
    | 'requiredCompanyYears'
    | 'thresholdId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly thresholds: CountrySectorCell.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClaimRatePercent'
     */
    readonly claimRatePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceLevel'
     */
    readonly confidenceLevel: $PropType['double'] | undefined;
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
     *   display name: 'IsSatisfied'
     */
    readonly isSatisfied: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiredCompanyYears'
     */
    readonly requiredCompanyYears: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThresholdId'
     */
    readonly thresholdId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<
    StatisticalSufficiencyThreshold,
    StatisticalSufficiencyThreshold.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatisticalSufficiencyThreshold.Props = keyof StatisticalSufficiencyThreshold.Props,
  > = $Osdk.Instance<StatisticalSufficiencyThreshold, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatisticalSufficiencyThreshold.Props = keyof StatisticalSufficiencyThreshold.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatisticalSufficiencyThreshold extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatisticalSufficiencyThreshold';
  primaryKeyApiName: 'thresholdId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatisticalSufficiencyThreshold.ObjectSet;
    props: StatisticalSufficiencyThreshold.Props;
    linksType: StatisticalSufficiencyThreshold.Links;
    strictProps: StatisticalSufficiencyThreshold.StrictProps;
    requiredProps: 'thresholdId';
    apiName: 'StatisticalSufficiencyThreshold';
    description: 'A computed threshold (e.g., 299 incident-free company-years) needed to support a statistical claim about exposure rates.';
    displayName: 'Statistical Sufficiency Threshold';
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
      thresholds: $ObjectMetadata.Link<CountrySectorCell, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'thresholdId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClaimRatePercent'
       */
      claimRatePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceLevel'
       */
      confidenceLevel: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsSatisfied'
       */
      isSatisfied: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiredCompanyYears'
       */
      requiredCompanyYears: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThresholdId'
       */
      thresholdId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.StatisticalSufficiencyThreshold';
    status: 'ACTIVE';
    titleProperty: 'thresholdId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatisticalSufficiencyThreshold = {
  type: 'object',
  apiName: 'StatisticalSufficiencyThreshold',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'thresholdId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatisticalSufficiencyThreshold',
  },
} satisfies StatisticalSufficiencyThreshold & {
  internalDoNotUseMetadata: { rid: string };
} as StatisticalSufficiencyThreshold;
