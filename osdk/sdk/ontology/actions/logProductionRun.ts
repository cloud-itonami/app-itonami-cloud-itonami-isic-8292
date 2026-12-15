import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProductionRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    downtimeMinutes: {
      displayName: 'DowntimeMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitsProduced: {
      displayName: 'UnitsProduced';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    yieldRate: {
      displayName: 'YieldRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Records a production run segment with units produced, downtime, and yield rate for a batch.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly downtimeMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly logId: ActionParam.PrimitiveType<'string'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitsProduced: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldRate?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a production run segment with units produced, downtime, and yield rate for a batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProductionRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProductionRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a production run segment with units produced, downtime, and yield rate for a batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} downtimeMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} loggedAt
 * @param {ActionParam.PrimitiveType<"string">} logId
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"integer">} unitsProduced
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [yieldRate]
 */
export interface logProductionRun extends ActionDefinition<logProductionRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProductionRun';
    description: 'Records a production run segment with units produced, downtime, and yield rate for a batch.';
    displayName: 'Log Production Run';
    modifiedEntities: {
      ProductionRunLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logProductionRun.ParamsDefinition;
    rid: 'ri.action.log-production-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-production-run';

    signatures: logProductionRun.Signatures;
  };
  apiName: 'logProductionRun';
  type: 'action';
  unsanitizedApiName: 'log-production-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProductionRun: logProductionRun = {
  apiName: 'logProductionRun',
  type: 'action',
  unsanitizedApiName: 'log-production-run',
  osdkMetadata: $osdkMetadata,
};
