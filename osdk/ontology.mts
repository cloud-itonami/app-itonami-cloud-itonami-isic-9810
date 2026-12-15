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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9810 under ADR-2608130100 and ADR-0093.",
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

export const objHouseholdProductionUnit = defineObject({
  apiName: "HouseholdProductionUnit",
  displayName: "Household Production Unit",
  pluralDisplayName: "Household Production Units",
  description: "A registered private household engaged in own-account, non-market goods production tracked under ISIC 9810.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    householdName: str(),
    regionCode: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionActivity = defineObject({
  apiName: "ProductionActivity",
  displayName: "Production Activity",
  pluralDisplayName: "Production Activitys",
  description: "A specific own-account production activity performed by a household (e.g., subsistence farming, home food processing, household construction).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    activityType: str(),
    estimatedOutputVolume: dbl(),
    startTimestamp: ts(),
    isSelfConsumed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrackingPhase = defineObject({
  apiName: "TrackingPhase",
  displayName: "Tracking Phase",
  pluralDisplayName: "Tracking Phases",
  description: "A phase in the household production tracking lifecycle (registration, data-collection, validation, reporting).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isCompleted: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceHold = defineObject({
  apiName: "GovernanceHold",
  displayName: "Governance Hold",
  pluralDisplayName: "Governance Holds",
  description: "A hard hold raised by the governor actor that blocks progression to the next tracking phase until resolved.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    holdReason: str(),
    severity: str(),
    raisedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a state transition or governance decision within the tracking programme.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionDescription: str(),
    actorId: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHouseholdProductionActivities = defineLink({
  apiName: "householdProductionActivities",
  one: {
    object: objHouseholdProductionUnit,
    metadata: {
      apiName: "productionActivities",
      displayName: "productionActivities",
      pluralDisplayName: "productionActivities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionActivity,
    metadata: {
      apiName: "householdProductionUnit",
      displayName: "householdProductionUnit",
      pluralDisplayName: "householdProductionUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActivityTrackingPhases = defineLink({
  apiName: "activityTrackingPhases",
  one: {
    object: objProductionActivity,
    metadata: {
      apiName: "trackingPhases",
      displayName: "trackingPhases",
      pluralDisplayName: "trackingPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrackingPhase,
    metadata: {
      apiName: "activity",
      displayName: "activity",
      pluralDisplayName: "activity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGovernanceHolds = defineLink({
  apiName: "phaseGovernanceHolds",
  one: {
    object: objTrackingPhase,
    metadata: {
      apiName: "governanceHolds",
      displayName: "governanceHolds",
      pluralDisplayName: "governanceHolds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceHold,
    metadata: {
      apiName: "trackingPhase",
      displayName: "trackingPhase",
      pluralDisplayName: "trackingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHouseholdAuditEntries = defineLink({
  apiName: "householdAuditEntries",
  one: {
    object: objHouseholdProductionUnit,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "householdProductionUnit",
      displayName: "householdProductionUnit",
      pluralDisplayName: "householdProductionUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoldAuditTrail = defineLink({
  apiName: "holdAuditTrail",
  one: {
    object: objGovernanceHold,
    metadata: {
      apiName: "auditTrailEntries",
      displayName: "auditTrailEntries",
      pluralDisplayName: "auditTrailEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governanceHold",
      displayName: "governanceHold",
      pluralDisplayName: "governanceHold",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterHouseholdProductionUnit = defineCreateObjectAction({
  objectType: objHouseholdProductionUnit,
  apiName: "register-household-production-unit",
  displayName: "Register Household Production Unit",
  description: "Registers a new private household into the ISIC 9810 tracking programme with initial metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    householdName: reqStr(),
    regionCode: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProductionActivity = defineCreateObjectAction({
  objectType: objProductionActivity,
  apiName: "record-production-activity",
  displayName: "Record Production Activity",
  description: "Logs a new own-account production activity for a household unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    activityType: reqStr(),
    estimatedOutputVolume: reqDbl(),
    startTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceTrackingPhase = defineCreateObjectAction({
  objectType: objTrackingPhase,
  apiName: "advance-tracking-phase",
  displayName: "Advance Tracking Phase",
  description: "Moves a tracking phase to completed status, subject to governance hold checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseGovernanceHold = defineCreateObjectAction({
  objectType: objGovernanceHold,
  apiName: "raise-governance-hold",
  displayName: "Raise Governance Hold",
  description: "Creates a hard hold on a tracking phase that blocks progression until resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    holdReason: reqStr(),
    severity: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveGovernanceHold = defineCreateObjectAction({
  objectType: objGovernanceHold,
  apiName: "resolve-governance-hold",
  displayName: "Resolve Governance Hold",
  description: "Marks a governance hold as resolved, allowing phase progression to continue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    holdReason: reqStr(),
    severity: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable audit record documenting a state transition or governance decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionDescription: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
