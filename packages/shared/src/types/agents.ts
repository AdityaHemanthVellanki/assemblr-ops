export interface Agent {
  id: string;
  organization_id: string;
  name: string;
  description: string;
  current_version_id: string | null;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface AgentVersion {
  id: string;
  agent_id: string;
  version_number: number;
  system_prompt: string;
  model_config: ModelConfig;
  temperature: number;
  tool_schema: Record<string, unknown>;
  memory_config: Record<string, unknown>;
  policy_config: Record<string, unknown>;
  author: string;
  created_at: string;
}

export interface ModelConfig {
  model: string;
  provider: string;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
}
