import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objPackagingBatch = defineObject({
  apiName: "PackagingBatch",
  displayName: "Packaging Batch",
  pluralDisplayName: "Packaging Batchs",
  description: "A production batch or run of contract-packaging work (bottling, blister-packing, gift-wrapping, bulk-to-retail repackaging) with quantity and timing data.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productName: str(),
    quantity: int(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    isFoodGrade: bool(),
    isPharmaGrade: bool(),
    logId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPackagingLine = defineObject({
  apiName: "PackagingLine",
  displayName: "Packaging Line",
  pluralDisplayName: "Packaging Lines",
  description: "A physical packaging line or station used for contract-packaging operations, including staffing and equipment metadata.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    lineName: str(),
    capacityPerHour: int(),
    staffCount: int(),
    lastCalibration: ts(),
    isOperational: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSupplyOrder = defineObject({
  apiName: "MaterialSupplyOrder",
  displayName: "Material Supply Order",
  pluralDisplayName: "Material Supply Orders",
  description: "A supply order for packaging materials (bottles, blister film, labels, cartons) coordinated with registered suppliers.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    supplierName: str(),
    materialType: str(),
    quantityOrdered: int(),
    orderDate: ts(),
    expectedDelivery: ts(),
    isReceived: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityConcern = defineObject({
  apiName: "QualityConcern",
  displayName: "Quality Concern",
  pluralDisplayName: "Quality Concerns",
  description: "A flagged quality concern related to package integrity, tamper evidence, labeling accuracy, or contamination.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severity: str(),
    detectedAt: ts(),
    isResolved: bool(),
    resolutionNotes: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPackagingOperator = defineObject({
  apiName: "PackagingOperator",
  displayName: "Packaging Operator",
  pluralDisplayName: "Packaging Operators",
  description: "A staff member or operator assigned to packaging-line scheduling and execution within the contract-packaging operation.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    certificationLevel: str(),
    assignedLineId: str(),
    shiftStart: ts(),
    isActive: bool(),
    lineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionRunLog = defineObject({
  apiName: "ProductionRunLog",
  displayName: "Production Run Log",
  pluralDisplayName: "Production Run Logs",
  description: "A log entry recording production run/quantity data for a packaging batch, including throughput and downtime metrics.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    unitsProduced: int(),
    downtimeMinutes: int(),
    loggedAt: ts(),
    operatorId: str(),
    yieldRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchAssignedToLine = defineLink({
  apiName: "batchAssignedToLine",
  one: {
    object: objPackagingBatch,
    metadata: {
      apiName: "lines",
      displayName: "lines",
      pluralDisplayName: "lines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackagingLine,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkLineStaffedByOperator = defineLink({
  apiName: "lineStaffedByOperator",
  one: {
    object: objPackagingLine,
    metadata: {
      apiName: "operators",
      displayName: "operators",
      pluralDisplayName: "operators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackagingOperator,
    metadata: {
      apiName: "lines",
      displayName: "lines",
      pluralDisplayName: "lines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const linkBatchConsumesSupply = defineLink({
  apiName: "batchConsumesSupply",
  one: {
    object: objPackagingBatch,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSupplyOrder,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasQualityConcern = defineLink({
  apiName: "batchHasQualityConcern",
  one: {
    object: objPackagingBatch,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityConcern,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkRunLogForBatch = defineLink({
  apiName: "runLogForBatch",
  one: {
    object: objProductionRunLog,
    metadata: {
      apiName: "logs",
      displayName: "logs",
      pluralDisplayName: "logs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackagingBatch,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "logId",
});

export const actionCreatePackagingBatch = defineCreateObjectAction({
  objectType: objPackagingBatch,
  apiName: "create-packaging-batch",
  displayName: "Create Packaging Batch",
  description: "Creates a new packaging batch record with product, quantity, and scheduling data for a contract-packaging run.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productName: reqStr(),
    quantity: reqInt(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcern,
  apiName: "flag-quality-concern",
  displayName: "Flag Quality Concern",
  description: "Flags a package-integrity, tamper-evidence, labeling-accuracy, or contamination concern against a batch.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogProductionRun = defineCreateObjectAction({
  objectType: objProductionRunLog,
  apiName: "log-production-run",
  displayName: "Log Production Run",
  description: "Records a production run segment with units produced, downtime, and yield rate for a batch.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    unitsProduced: reqInt(),
    downtimeMinutes: reqInt(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceMaterialOrder = defineCreateObjectAction({
  objectType: objMaterialSupplyOrder,
  apiName: "place-material-order",
  displayName: "Place Material Supply Order",
  description: "Creates a new supply order for packaging materials with a registered supplier.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    supplierName: reqStr(),
    materialType: reqStr(),
    quantityOrdered: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignOperatorToLine = defineCreateObjectAction({
  objectType: objPackagingOperator,
  apiName: "assign-operator-to-line",
  displayName: "Assign Operator to Line",
  description: "Assigns a packaging operator to a specific packaging line for a shift.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqStr(),
    assignedLineId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
