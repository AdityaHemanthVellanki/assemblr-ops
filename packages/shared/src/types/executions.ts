export const EXECUTION_STATUSES = [
  'running',
  'completed',
  'failed',
  'blocked',
] as const;

export type ExecutionStatus = (typeof EXECUTION_STATUSES)[number];

export interface Execution {
  id: string;
  organization_id: string;
  agent_id: string;
  version_id: string;
  parent_execution_id: string | null;
  status: ExecutionStatus;
  total_cost_usd: number;
  total_tokens_in: number;
  total_tokens_out: number;
  total_latency_ms: number;
  error_message: string | null;
  started_at: string;
  completed_at: string | null;
  metadata: Record<string, unknown>;
}
