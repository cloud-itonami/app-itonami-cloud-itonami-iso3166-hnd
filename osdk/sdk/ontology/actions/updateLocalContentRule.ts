import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateLocalContentRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicableSectors: {
      displayName: 'ApplicableSectors';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    minimumLocalPercentage: {
      displayName: 'MinimumLocalPercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ruleCode: {
      displayName: 'RuleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Updates or activates a local-content regulation applicable to government contracts.
   */
  export interface Params {
    readonly applicableSectors?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly minimumLocalPercentage: ActionParam.PrimitiveType<'double'>;

    readonly ruleCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates or activates a local-content regulation applicable to government contracts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateLocalContentRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateLocalContentRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates or activates a local-content regulation applicable to government contracts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [applicableSectors]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} minimumLocalPercentage
 * @param {ActionParam.PrimitiveType<"string">} ruleCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateLocalContentRule extends ActionDefinition<updateLocalContentRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateLocalContentRule';
    description: 'Updates or activates a local-content regulation applicable to government contracts.';
    displayName: 'Update Local Content Rule';
    modifiedEntities: {
      LocalContentRule: {
        created: true;
        modified: false;
      };
    };
    parameters: updateLocalContentRule.ParamsDefinition;
    rid: 'ri.action.update-local-content-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-local-content-rule';

    signatures: updateLocalContentRule.Signatures;
  };
  apiName: 'updateLocalContentRule';
  type: 'action';
  unsanitizedApiName: 'update-local-content-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateLocalContentRule: updateLocalContentRule = {
  apiName: 'updateLocalContentRule',
  type: 'action',
  unsanitizedApiName: 'update-local-content-rule',
  osdkMetadata: $osdkMetadata,
};
