import { z } from 'zod';
import { POLICY_RULE_TYPES, ENFORCEMENT_LEVELS } from '../types/policies.js';

export const maxCostConfigSchema = z.object({
  max_usd: z.number().positive(),
});

export const blockedToolsConfigSchema = z.object({
  tools: z.array(z.string()).min(1),
});

export const confidenceThresholdConfigSchema = z.object({
  min_confidence: z.number().min(0).max(1),
});

export const maxTimeConfigSchema = z.object({
  max_ms: z.number().int().positive(),
});

export const humanApprovalConfigSchema = z.object({
  event_types: z.array(z.string()).min(1),
});

export const ruleConfigSchema = z.union([
  maxCostConfigSchema,
  blockedToolsConfigSchema,
  confidenceThresholdConfigSchema,
  maxTimeConfigSchema,
  humanApprovalConfigSchema,
]);

export const createPolicySchema = z.object({
  agent_id: z.string().uuid().nullable().optional(),
  name: z.string().min(1).max(255),
  rule_type: z.enum(POLICY_RULE_TYPES),
  rule_config: z.record(z.unknown()),
  enforcement: z.enum(ENFORCEMENT_LEVELS),
  is_active: z.boolean().default(true),
});

export const updatePolicySchema = createPolicySchema.partial();

export type CreatePolicyInput = z.infer<typeof createPolicySchema>;
export type UpdatePolicyInput = z.infer<typeof updatePolicySchema>;
