import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createPackagingBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    isFoodGrade: {
      displayName: 'IsFoodGrade';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isPharmaGrade: {
      displayName: 'IsPharmaGrade';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productName: {
      displayName: 'ProductName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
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
   * Creates a new packaging batch record with product, quantity, and scheduling data for a contract-packaging run.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFoodGrade?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isPharmaGrade?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logId?: ActionParam.PrimitiveType<'string'> | null;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly scheduledEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new packaging batch record with product, quantity, and scheduling data for a contract-packaging run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createPackagingBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createPackagingBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new packaging batch record with product, quantity, and scheduling data for a contract-packaging run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFoodGrade]
 * @param {ActionParam.PrimitiveType<"boolean">} [isPharmaGrade]
 * @param {ActionParam.PrimitiveType<"string">} [logId]
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createPackagingBatch extends ActionDefinition<createPackagingBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createPackagingBatch';
    description: 'Creates a new packaging batch record with product, quantity, and scheduling data for a contract-packaging run.';
    displayName: 'Create Packaging Batch';
    modifiedEntities: {
      PackagingBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: createPackagingBatch.ParamsDefinition;
    rid: 'ri.action.create-packaging-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-packaging-batch';

    signatures: createPackagingBatch.Signatures;
  };
  apiName: 'createPackagingBatch';
  type: 'action';
  unsanitizedApiName: 'create-packaging-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const createPackagingBatch: createPackagingBatch = {
  apiName: 'createPackagingBatch',
  type: 'action',
  unsanitizedApiName: 'create-packaging-batch',
  osdkMetadata: $osdkMetadata,
};
