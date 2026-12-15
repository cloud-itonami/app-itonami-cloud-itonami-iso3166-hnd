export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-hnd" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hndmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Hnd" as const;
export const ONTOLOGY_DISPLAY_NAME = "Honduras Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISO 3166 HND public-sector market-entry compliance covering procurement registration, tax/business filing, and local-content rules for Honduras government contracts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hnd-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegistration": "entityId",
  "TaxFilingRecord": "entityId",
  "LocalContentRule": "entityId",
  "ComplianceGovernor": "entityId",
  "MarketEntryProposal": "entityId",
  "OperatorEntity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-procurement-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "entityId"
  },
  "submit-tax-filing": {
    "objectType": "TaxFilingRecord",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-proposal": {
    "objectType": "MarketEntryProposal",
    "primaryKey": "entityId"
  },
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "update-local-content-rule": {
    "objectType": "LocalContentRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
