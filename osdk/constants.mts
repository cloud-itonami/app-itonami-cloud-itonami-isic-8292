export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8292" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-829-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.contractpackagingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8292" as const;
export const ONTOLOGY_DISPLAY_NAME = "Contract Packaging Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8292 contract/third-party packaging activities covering batch production, line scheduling, material supply coordination, and package-integrity quality governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/contract-packaging-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PackagingBatch": "batchId",
  "PackagingLine": "lineId",
  "MaterialSupplyOrder": "orderId",
  "QualityConcern": "concernId",
  "PackagingOperator": "operatorId",
  "ProductionRunLog": "logId"
} as const;
export const ACTION_BINDINGS = {
  "create-packaging-batch": {
    "objectType": "PackagingBatch",
    "primaryKey": "batchId"
  },
  "flag-quality-concern": {
    "objectType": "QualityConcern",
    "primaryKey": "concernId"
  },
  "log-production-run": {
    "objectType": "ProductionRunLog",
    "primaryKey": "logId"
  },
  "place-material-order": {
    "objectType": "MaterialSupplyOrder",
    "primaryKey": "orderId"
  },
  "assign-operator-to-line": {
    "objectType": "PackagingOperator",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
