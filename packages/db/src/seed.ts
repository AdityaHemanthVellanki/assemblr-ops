import { getDb, closePool } from './client.js';
import { organizations } from './schema/organizations.js';
import { apiKeys } from './schema/api-keys.js';
import { agents } from './schema/agents.js';
import { agentVersions } from './schema/agent-versions.js';
import { createHash } from 'node:crypto';

async function seed() {
  const db = getDb();

  console.log('Seeding database...');

  // Create default organization
  const [org] = await db.insert(organizations).values({
    name: 'Assemblr Dev',
    slug: 'assemblr-dev',
    settings: { tier: 'development' },
  }).returning();

  console.log(`Created org: ${org.name} (${org.id})`);

  // Create development API key
  // The actual key for dev: asm_dev_key_for_local_development_only
  const devKey = 'asm_dev_key_for_local_development_only_0000';
  const keyHash = createHash('sha256').update(devKey).digest('hex');

  const [key] = await db.insert(apiKeys).values({
    organization_id: org.id,
    name: 'Development Key',
    key_hash: keyHash,
    key_prefix: devKey.slice(0, 12),
    scopes: ['events:write', 'read:all'],
    is_active: true,
  }).returning();

  console.log(`Created API key: ${key.key_prefix}... (${key.id})`);
  console.log(`  Full key for dev use: ${devKey}`);

  // Create a sample agent
  const [agent] = await db.insert(agents).values({
    organization_id: org.id,
    name: 'Research Assistant',
    description: 'An AI agent that performs web research and summarization',
    tags: ['research', 'summarization'],
  }).returning();

  console.log(`Created agent: ${agent.name} (${agent.id})`);

  // Create a version for the agent
  const [version] = await db.insert(agentVersions).values({
    agent_id: agent.id,
    version_number: 1,
    system_prompt: 'You are a research assistant that helps users find and summarize information.',
    model_config: { model: 'gpt-4o', provider: 'openai', max_tokens: 4096 },
    temperature: '0.7',
    tool_schema: {
      web_search: { description: 'Search the web', parameters: { query: 'string' } },
      summarize: { description: 'Summarize text', parameters: { text: 'string' } },
    },
    memory_config: { type: 'conversation', max_messages: 50 },
    policy_config: {},
    author: 'system',
  }).returning();

  // Update agent with current version
  const { eq } = await import('drizzle-orm');
  await db.update(agents).set({ current_version_id: version.id }).where(eq(agents.id, agent.id));

  console.log(`Created version: v${version.version_number} (${version.id})`);

  console.log('\nSeed complete. Development credentials:');
  console.log(`  Org ID: ${org.id}`);
  console.log(`  Agent ID: ${agent.id}`);
  console.log(`  Version ID: ${version.id}`);
  console.log(`  API Key: ${devKey}`);

  await closePool();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
