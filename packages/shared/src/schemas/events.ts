import { z } from 'zod';
import { EVENT_TYPES } from '../types/events.js';

export const agentEventSchema = z.object({
  id: z.string().uuid(),
  timestamp: z.string().datetime(),
  organization_id: z.string().uuid(),
  agent_id: z.string().uuid(),
  execution_id: z.string().uuid(),
  version_id: z.string().uuid(),
  parent_execution_id: z.string().uuid().nullable(),
  event_type: z.enum(EVENT_TYPES),
  latency_ms: z.number().int().nonnegative().nullable(),
  cost_increment_usd: z.number().nonnegative().default(0),
  token_input_count: z.number().int().nonnegative().default(0),
  token_output_count: z.number().int().nonnegative().default(0),
  model_name: z.string().max(100).nullable(),
  tool_name: z.string().max(255).nullable(),
  payload_input: z.record(z.unknown()).default({}),
  payload_output: z.record(z.unknown()).default({}),
  policy_evaluations: z.array(z.object({
    policy_id: z.string().uuid(),
    policy_name: z.string(),
    rule_type: z.string(),
    result: z.enum(['pass', 'fail', 'warn']),
    details: z.record(z.unknown()),
  })).default([]),
  confidence_score: z.number().min(0).max(1).nullable(),
  error_message: z.string().nullable(),
  sequence_number: z.number().int().nonnegative(),
});

export const batchEventsSchema = z.object({
  events: z.array(agentEventSchema).min(1).max(1000),
});

export type AgentEventInput = z.infer<typeof agentEventSchema>;
export type BatchEventsInput = z.infer<typeof batchEventsSchema>;
