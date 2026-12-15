export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9810" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-981-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.householdownaccountproductiontracking" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9810" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 9810 Household Production Tracking" as const;
export const ONTOLOGY_SUMMARY = "Ontology for registering and tracking non-market household own-account production activities (ISIC Rev.4 class 9810) within a rural-development or national-statistics-office survey programme." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/household-own-account-production-tracking-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HouseholdProductionUnit": "entityId",
  "ProductionActivity": "entityId",
  "TrackingPhase": "entityId",
  "GovernanceHold": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-household-production-unit": {
    "objectType": "HouseholdProductionUnit",
    "primaryKey": "entityId"
  },
  "record-production-activity": {
    "objectType": "ProductionActivity",
    "primaryKey": "entityId"
  },
  "advance-tracking-phase": {
    "objectType": "TrackingPhase",
    "primaryKey": "entityId"
  },
  "raise-governance-hold": {
    "objectType": "GovernanceHold",
    "primaryKey": "entityId"
  },
  "resolve-governance-hold": {
    "objectType": "GovernanceHold",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
