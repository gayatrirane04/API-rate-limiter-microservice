import redis from "@/lib/redis";

export async function GET() {
  try {
    // Write something to Redis    await redis.set("hello", "world");
    await redis.set("hello", "world");
    // Read it back
    const value = await redis.get("hello");


    return new Response(
      JSON.stringify({ message: "Redis is working!", value }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Redis connection failed", details: error.message }),
      { status: 500 }
    );
  }
}
