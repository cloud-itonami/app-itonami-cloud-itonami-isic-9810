import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordProductionActivity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityType: {
      displayName: 'ActivityType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedOutputVolume: {
      displayName: 'EstimatedOutputVolume';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSelfConsumed: {
      displayName: 'IsSelfConsumed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    startTimestamp: {
      displayName: 'StartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a new own-account production activity for a household unit.
   */
  export interface Params {
    readonly activityType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedOutputVolume: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfConsumed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly startTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new own-account production activity for a household unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordProductionActivity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordProductionActivity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new own-account production activity for a household unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activityType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedOutputVolume
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSelfConsumed]
 * @param {ActionParam.PrimitiveType<"timestamp">} startTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordProductionActivity extends ActionDefinition<recordProductionActivity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordProductionActivity';
    description: 'Logs a new own-account production activity for a household unit.';
    displayName: 'Record Production Activity';
    modifiedEntities: {
      ProductionActivity: {
        created: true;
        modified: false;
      };
    };
    parameters: recordProductionActivity.ParamsDefinition;
    rid: 'ri.action.record-production-activity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-production-activity';

    signatures: recordProductionActivity.Signatures;
  };
  apiName: 'recordProductionActivity';
  type: 'action';
  unsanitizedApiName: 'record-production-activity';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordProductionActivity: recordProductionActivity = {
  apiName: 'recordProductionActivity',
  type: 'action',
  unsanitizedApiName: 'record-production-activity',
  osdkMetadata: $osdkMetadata,
};
