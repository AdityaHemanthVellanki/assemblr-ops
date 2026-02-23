export const KAFKA_TOPICS = {
  AGENT_EVENTS: 'agent-events',
  PROCESSED_EVENTS: 'processed-events',
} as const;

export const KAFKA_CONSUMER_GROUPS = {
  PROCESSING: 'assemblr-processing',
  GATEWAY: 'assemblr-gateway',
} as const;
