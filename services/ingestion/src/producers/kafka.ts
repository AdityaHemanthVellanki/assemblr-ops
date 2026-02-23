import { Kafka, Producer, CompressionTypes } from 'kafkajs';
import { KAFKA_TOPICS } from '@assemblr/shared';

let producer: Producer | null = null;
let kafka: Kafka | null = null;

export function getKafka(): Kafka {
  if (!kafka) {
    kafka = new Kafka({
      clientId: 'assemblr-ingestion',
      brokers: (process.env.KAFKA_BROKERS || 'localhost:19092').split(','),
      retry: {
        initialRetryTime: 100,
        retries: 5,
      },
    });
  }
  return kafka;
}

export async function connectProducer(): Promise<Producer> {
  if (!producer) {
    producer = getKafka().producer({
      allowAutoTopicCreation: true,
      transactionTimeout: 30000,
    });
    await producer.connect();
    console.log('Kafka producer connected');
  }
  return producer;
}

export async function publishEvent(
  event: Record<string, unknown>,
): Promise<void> {
  const p = await connectProducer();
  const orgId = event.organization_id as string;

  await p.send({
    topic: KAFKA_TOPICS.AGENT_EVENTS,
    compression: CompressionTypes.GZIP,
    messages: [
      {
        key: orgId,
        value: JSON.stringify(event),
        timestamp: Date.now().toString(),
      },
    ],
  });
}

export async function publishEventBatch(
  events: Record<string, unknown>[],
): Promise<void> {
  const p = await connectProducer();

  const messages = events.map((event) => ({
    key: event.organization_id as string,
    value: JSON.stringify(event),
    timestamp: Date.now().toString(),
  }));

  await p.send({
    topic: KAFKA_TOPICS.AGENT_EVENTS,
    compression: CompressionTypes.GZIP,
    messages,
  });
}

export async function disconnectProducer(): Promise<void> {
  if (producer) {
    await producer.disconnect();
    producer = null;
    console.log('Kafka producer disconnected');
  }
}
