export const POLICY_RULE_TYPES = [
  'max_execution_cost_usd',
  'blocked_tools',
  'confidence_threshold',
  'max_execution_time_ms',
  'required_human_approval',
] as const;

export type PolicyRuleType = (typeof POLICY_RULE_TYPES)[number];

export const ENFORCEMENT_LEVELS = ['block', 'warn', 'log'] as const;

export type EnforcementLevel = (typeof ENFORCEMENT_LEVELS)[number];

export interface Policy {
  id: string;
  organization_id: string;
  agent_id: string | null;
  name: string;
  rule_type: PolicyRuleType;
  rule_config: PolicyRuleConfig;
  enforcement: EnforcementLevel;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type PolicyRuleConfig =
  | MaxCostConfig
  | BlockedToolsConfig
  | ConfidenceThresholdConfig
  | MaxTimeConfig
  | HumanApprovalConfig;

export interface MaxCostConfig {
  max_usd: number;
}

export interface BlockedToolsConfig {
  tools: string[];
}

export interface ConfidenceThresholdConfig {
  min_confidence: number;
}

export interface MaxTimeConfig {
  max_ms: number;
}

export interface HumanApprovalConfig {
  event_types: string[];
}
