import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/src/lib/logger';

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number; // milliseconds
}

export const RATE_LIMIT_PRESETS = {
  PUBLIC: { maxRequests: 10, windowMs: 60 * 1000 }, // 10 per minute
  CONTACT: { maxRequests: 5, windowMs: 60 * 1000 }, // 5 per minute
  API: { maxRequests: 100, windowMs: 60 * 1000 }, // 100 per minute
  AUTH: { maxRequests: 5, windowMs: 15 * 60 * 1000 }, // 5 per 15 minutes
};

/**
 * Get client IP from request
 */
function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0].trim() : request.headers.get('x-real-ip') || 'unknown';
  return ip;
}

/**
 * Check rate limit for a given key
 */
export function checkRateLimit(key: string, config: RateLimitConfig): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now >= entry.resetTime) {
    rateLimitStore.set(key, {
      count: 1,
      resetTime: now + config.windowMs,
    });
    return true;
  }

  if (entry.count >= config.maxRequests) {
    return false;
  }

  entry.count++;
  return true;
}

/**
 * Middleware to enforce rate limiting
 */
export function withRateLimit(config: RateLimitConfig) {
  return async (
    request: NextRequest,
    context: { params: any }
  ): Promise<NextResponse | undefined> => {
    const clientIp = getClientIp(request);
    const endpoint = new URL(request.url).pathname;
    const key = `${clientIp}:${endpoint}`;

    const allowed = checkRateLimit(key, config);

    if (!allowed) {
      logger.warn(`Rate limit exceeded for ${key}`);
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    return undefined; // Continue to next middleware/handler
  };
}

/**
 * Clean up old entries from rate limit store periodically
 */
export function cleanupRateLimitStore() {
  const now = Date.now();
  let cleaned = 0;

  for (const [key, entry] of rateLimitStore.entries()) {
    if (now >= entry.resetTime) {
      rateLimitStore.delete(key);
      cleaned++;
    }
  }

  if (cleaned > 0) {
    logger.debug(`Cleaned up ${cleaned} rate limit entries`);
  }
}

// Run cleanup every 5 minutes
if (typeof global !== 'undefined') {
  (global as any).rateLimitCleanupInterval ??= setInterval(
    cleanupRateLimitStore,
    5 * 60 * 1000
  );
}
