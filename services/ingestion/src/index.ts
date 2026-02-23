import 'dotenv/config';
import { buildServer } from './server.js';
import { disconnectProducer } from './producers/kafka.js';
import { closePool } from '@assemblr/db';

const PORT = parseInt(process.env.INGESTION_PORT || '3001', 10);

async function main() {
  const server = buildServer();

  const shutdown = async () => {
    console.log('Shutting down ingestion service...');
    await server.close();
    await disconnectProducer();
    await closePool();
    process.exit(0);
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);

  await server.listen({ port: PORT, host: '0.0.0.0' });
  console.log(`Ingestion service listening on port ${PORT}`);
}

main().catch((err) => {
  console.error('Failed to start ingestion service:', err);
  process.exit(1);
});
