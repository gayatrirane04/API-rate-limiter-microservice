import { createClient } from 'redis';

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
if (!globalThis.__redisClient) {
  globalThis.__redisClient = createClient({ url: redisUrl });
  globalThis.__redisClient.on('error', (err) => console.error('Redis error', err));
}
export async function getRedis() {
  const client = globalThis.__redisClient;
  if (!client.isOpen) {
    await client.connect();
  }
  return client;
}
