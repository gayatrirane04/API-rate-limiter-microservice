import { auth } from "@clerk/nextjs/server";
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

export async function POST(request) {
  const { userId } = auth();
  
  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const key = `rate_limit:${userId}`;
  const limit = 10;
  const window = 60;

  const current = await redis.incr(key);
  
  if (current === 1) {
    await redis.expire(key, window);
  }

  if (current > limit) {
    return Response.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  return Response.json({ 
    success: true, 
    remaining: limit - current 
  });
}