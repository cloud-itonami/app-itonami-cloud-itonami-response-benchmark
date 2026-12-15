import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-response-benchmark under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBenchmarkMeasurement = defineObject({
  apiName: "BenchmarkMeasurement",
  displayName: "Benchmark Measurement",
  pluralDisplayName: "Benchmark Measurements",
  description: "A single observed response-time measurement for a screening control firing within a transfer window.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    observedLatencyHours: dbl(),
    transferWindowHours: dbl(),
    effectiveStrength: dbl(),
    isWithinWindow: bool(),
    capturedAt: ts(),
    refusalId: str(),
    controlId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCountrySectorCell = defineObject({
  apiName: "CountrySectorCell",
  displayName: "Country-Sector Cell",
  pluralDisplayName: "Country-Sector Cells",
  description: "A granularity cell defined by a country and economic sector, used as the aggregation unit for response-time benchmarks.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    countryCode: str(),
    sectorCode: str(),
    p99ResponseHours: dbl(),
    sampleSize: int(),
    isPublished: bool(),
    measurementId: str(),
    thresholdId: str(),
    seedId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefusalRecord = defineObject({
  apiName: "RefusalRecord",
  displayName: "Refusal Record",
  pluralDisplayName: "Refusal Records",
  description: "A documented refusal to publish or aggregate a measurement, preserving the aggregate-only posture.",
  primaryKeyPropertyApiName: "refusalId",
  titlePropertyApiName: "refusalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    refusalId: str(),
    refusalReason: str(),
    refusedMeasurementId: str(),
    isAggregateOnly: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatisticalSufficiencyThreshold = defineObject({
  apiName: "StatisticalSufficiencyThreshold",
  displayName: "Statistical Sufficiency Threshold",
  pluralDisplayName: "Statistical Sufficiency Thresholds",
  description: "A computed threshold (e.g., 299 incident-free company-years) needed to support a statistical claim about exposure rates.",
  primaryKeyPropertyApiName: "thresholdId",
  titlePropertyApiName: "thresholdId",
  implementsInterfaces: interfaceMapping,
  properties: {
    thresholdId: str(),
    requiredCompanyYears: int(),
    claimRatePercent: dbl(),
    confidenceLevel: dbl(),
    isSatisfied: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScreeningControl = defineObject({
  apiName: "ScreeningControl",
  displayName: "Screening Control",
  pluralDisplayName: "Screening Controls",
  description: "A bank's screening control that fires during a transfer window, measured for response latency and effectiveness.",
  primaryKeyPropertyApiName: "controlId",
  titlePropertyApiName: "controlId",
  implementsInterfaces: interfaceMapping,
  properties: {
    controlId: str(),
    controlName: str(),
    averageLatencyHours: dbl(),
    maxLatencyHours: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenchmarkSeed = defineObject({
  apiName: "BenchmarkSeed",
  displayName: "Benchmark Seed",
  pluralDisplayName: "Benchmark Seeds",
  description: "Initial seed data loaded from resources/response-benchmark-seed.edn to bootstrap the benchmark library.",
  primaryKeyPropertyApiName: "seedId",
  titlePropertyApiName: "seedId",
  implementsInterfaces: interfaceMapping,
  properties: {
    seedId: str(),
    seedVersion: str(),
    entryCount: int(),
    isLoaded: bool(),
    loadedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMeasurementBelongsToCell = defineLink({
  apiName: "measurementBelongsToCell",
  one: {
    object: objBenchmarkMeasurement,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCountrySectorCell,
    metadata: {
      apiName: "cell",
      displayName: "cell",
      pluralDisplayName: "cell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "measurementId",
});

export const linkRefusalRefersToMeasurement = defineLink({
  apiName: "refusalRefersToMeasurement",
  one: {
    object: objRefusalRecord,
    metadata: {
      apiName: "refusals",
      displayName: "refusals",
      pluralDisplayName: "refusals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenchmarkMeasurement,
    metadata: {
      apiName: "measurement",
      displayName: "measurement",
      pluralDisplayName: "measurement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "refusalId",
});

export const linkThresholdAppliesToCell = defineLink({
  apiName: "thresholdAppliesToCell",
  one: {
    object: objStatisticalSufficiencyThreshold,
    metadata: {
      apiName: "thresholds",
      displayName: "thresholds",
      pluralDisplayName: "thresholds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCountrySectorCell,
    metadata: {
      apiName: "cellRef3",
      displayName: "cellRef3",
      pluralDisplayName: "cellRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "thresholdId",
});

export const linkControlProducedMeasurement = defineLink({
  apiName: "controlProducedMeasurement",
  one: {
    object: objScreeningControl,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenchmarkMeasurement,
    metadata: {
      apiName: "control",
      displayName: "control",
      pluralDisplayName: "control",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "controlId",
});

export const linkSeedPopulatesCell = defineLink({
  apiName: "seedPopulatesCell",
  one: {
    object: objBenchmarkSeed,
    metadata: {
      apiName: "cells",
      displayName: "cells",
      pluralDisplayName: "cells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCountrySectorCell,
    metadata: {
      apiName: "seed",
      displayName: "seed",
      pluralDisplayName: "seed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "seedId",
});

export const actionPublishAggregateResponseTime = defineCreateObjectAction({
  objectType: objCountrySectorCell,
  apiName: "publish-aggregate-response-time",
  displayName: "Publish Aggregate Response Time",
  description: "Marks a country-sector cell as published, making its aggregate p99 response time available for comparison.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    countryCode: reqStr(),
    sectorCode: reqStr(),
    p99ResponseHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordRefusal = defineCreateObjectAction({
  objectType: objRefusalRecord,
  apiName: "record-refusal",
  displayName: "Record Refusal",
  description: "Documents a refusal to publish or disaggregate a measurement, preserving the aggregate-only posture.",
  status: "active",
  parameterConfiguration: {
    refusalId: reqStr(),
    refusalReason: reqStr(),
    refusedMeasurementId: reqStr(),
    isAggregateOnly: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateSufficiencyThreshold = defineCreateObjectAction({
  objectType: objStatisticalSufficiencyThreshold,
  apiName: "evaluate-sufficiency-threshold",
  displayName: "Evaluate Sufficiency Threshold",
  description: "Recomputes whether current data satisfies the statistical sufficiency threshold for a given claim rate.",
  status: "active",
  parameterConfiguration: {
    thresholdId: reqStr(),
    requiredCompanyYears: reqInt(),
    claimRatePercent: reqDbl(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterScreeningControl = defineCreateObjectAction({
  objectType: objScreeningControl,
  apiName: "register-screening-control",
  displayName: "Register Screening Control",
  description: "Registers a new screening control for tracking response latency and effectiveness.",
  status: "active",
  parameterConfiguration: {
    controlId: reqStr(),
    controlName: reqStr(),
    averageLatencyHours: reqDbl(),
    maxLatencyHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLoadBenchmarkSeed = defineCreateObjectAction({
  objectType: objBenchmarkSeed,
  apiName: "load-benchmark-seed",
  displayName: "Load Benchmark Seed",
  description: "Loads seed data from resources/response-benchmark-seed.edn into the ontology.",
  status: "active",
  parameterConfiguration: {
    seedId: reqStr(),
    seedVersion: reqStr(),
    entryCount: reqInt(),
    isLoaded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
