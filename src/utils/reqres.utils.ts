import { redisClient } from "../config/redis.config";

const REQUEST_ID_COUNTER_KEY = "request-id-counter";

/**
 * Atomically increments and returns the persistent request ID counter from Redis.
 */
export async function getRequestId(): Promise<number> {
  return redisClient.incr(REQUEST_ID_COUNTER_KEY);
}
