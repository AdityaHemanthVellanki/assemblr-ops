export const EVENT_TYPES = [
  'AGENT_STARTED',
  'STEP_STARTED',
  'LLM_CALLED',
  'LLM_COMPLETED',
  'TOOL_CALLED',
  'TOOL_COMPLETED',
  'MEMORY_READ',
  'MEMORY_WRITE',
  'DELEGATION_CREATED',
  'POLICY_EVALUATED',
  'POLICY_BLOCKED',
  'AGENT_COMPLETED',
  'AGENT_FAILED',
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export interface AgentEvent {
  id: string;
  timestamp: string;
  organization_id: string;
  agent_id: string;
  execution_id: string;
  version_id: string;
  parent_execution_id: string | null;
  event_type: EventType;
  latency_ms: number | null;
  cost_increment_usd: number;
  token_input_count: number;
  token_output_count: number;
  model_name: string | null;
  tool_name: string | null;
  payload_input: Record<string, unknown>;
  payload_output: Record<string, unknown>;
  policy_evaluations: PolicyEvaluationResult[];
  confidence_score: number | null;
  error_message: string | null;
  sequence_number: number;
}

export interface PolicyEvaluationResult {
  policy_id: string;
  policy_name: string;
  rule_type: string;
  result: 'pass' | 'fail' | 'warn';
  details: Record<string, unknown>;
}

export interface ProcessedEvent extends AgentEvent {
  received_at: string;
  computed_cost_usd: number;
}
