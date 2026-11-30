import { NextResponse } from 'next/server';
import { logger } from '@/src/lib/logger';

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
  code?: string;
  details?: Record<string, any>;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export class ApiError extends Error {
  constructor(
    public statusCode: number = 500,
    message: string = 'Internal Server Error',
    public code: string = 'INTERNAL_ERROR',
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const ApiResponses = {
  success<T>(data: T, message?: string): ApiSuccessResponse<T> {
    return {
      success: true,
      data,
      message,
    };
  },

  error(
    message: string,
    statusCode: number = 500,
    code: string = 'INTERNAL_ERROR',
    details?: Record<string, any>
  ): ApiErrorResponse {
    return {
      success: false,
      error: message,
      code,
      details,
    };
  },

  unauthorized(): ApiErrorResponse {
    return ApiResponses.error(
      'Unauthorized',
      401,
      'UNAUTHORIZED'
    );
  },

  forbidden(): ApiErrorResponse {
    return ApiResponses.error(
      'Forbidden',
      403,
      'FORBIDDEN'
    );
  },

  notFound(resource?: string): ApiErrorResponse {
    return ApiResponses.error(
      resource ? `${resource} not found` : 'Not found',
      404,
      'NOT_FOUND'
    );
  },

  badRequest(message: string, details?: Record<string, any>): ApiErrorResponse {
    return ApiResponses.error(
      message,
      400,
      'BAD_REQUEST',
      details
    );
  },

  validation(errors: Record<string, string[]>): ApiErrorResponse {
    return ApiResponses.error(
      'Validation failed',
      400,
      'VALIDATION_ERROR',
      errors
    );
  },

  tooManyRequests(): ApiErrorResponse {
    return ApiResponses.error(
      'Too many requests',
      429,
      'RATE_LIMITED'
    );
  },
};

export function response<T>(
  data: T | ApiErrorResponse,
  statusCode: number = 200
): NextResponse {
  return NextResponse.json(data, { status: statusCode });
}

export function handleApiError(error: unknown): [ApiErrorResponse, number] {
  if (error instanceof ApiError) {
    logger.error({
      message: error.message,
      code: error.code,
      statusCode: error.statusCode,
      details: error.details,
    });
    return [ApiResponses.error(error.message, error.statusCode, error.code, error.details), error.statusCode];
  }

  // Zod validation errors are the sender's mistake, not a server fault
  if (error instanceof Error && error.name === 'ZodError') {
    return [ApiResponses.badRequest('Please check the form fields and try again'), 400];
  }

  if (error instanceof SyntaxError) {
    logger.warn({
      message: 'Invalid JSON in request body',
      error: error.message,
    });
    return [ApiResponses.badRequest('Invalid request body'), 400];
  }

  logger.error({
    message: error instanceof Error ? error.message : 'Unknown error',
    error,
  });

  return [ApiResponses.error('Internal server error', 500, 'INTERNAL_ERROR'), 500];
}
