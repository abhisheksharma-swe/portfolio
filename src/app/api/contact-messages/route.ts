import { prisma } from "@/src/lib/prisma";
import { auth } from "@/src/lib/auth";
import { NextResponse, NextRequest } from "next/server";
import { ApiResponses, handleApiError, response } from "@/src/lib/api-response";
import { ContactMessageSchema, ContactMessageUpdateSchema, DeleteSchema } from "@/src/lib/validation";
import { logger } from "@/src/lib/logger";
import { isMailConfigured, sendContactEmail } from "@/src/lib/mailer";
import { checkRateLimit, RATE_LIMIT_PRESETS } from "@/src/lib/rate-limit";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded ? forwarded.split(',')[0].trim() : request.headers.get('x-real-ip') || 'unknown';
}

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return response(ApiResponses.unauthorized(), 401);
  }

  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return response(ApiResponses.success(messages));
  } catch (error) {
    logger.error("Failed to fetch messages", { error });
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}

export async function POST(req: NextRequest) {
  // Rate limit for public endpoint
  const clientIp = getClientIp(req);
  const key = `contact:${clientIp}`;

  if (!checkRateLimit(key, RATE_LIMIT_PRESETS.CONTACT)) {
    logger.warn(`Rate limit exceeded for contact form from ${clientIp}`);
    return response(ApiResponses.tooManyRequests(), 429);
  }

  try {
    const body = await req.json();
    const validatedData = ContactMessageSchema.parse(body);


    // Deliver by email, and keep a copy for the admin panel when a database exists
    let emailed = false;
    let saved = false;

    if (isMailConfigured()) {
      try {
        await sendContactEmail(validatedData);
        emailed = true;
      } catch (error) {
        logger.error("Failed to email contact message", { error: String(error) });
      }
    }

    if (process.env.DATABASE_URL) {
      try {
        await prisma.contactMessage.create({
          data: {
            name: validatedData.name,
            email: validatedData.email,
            subject: validatedData.subject,
            message: validatedData.message,
            phone: validatedData.phone,
            status: "unread",
          },
        });
        saved = true;
      } catch (error) {
        logger.error("Failed to save contact message", { error: String(error) });
      }
    }

    if (!emailed && !saved) {
      return response(
        ApiResponses.error("Your message could not be sent. Please email me directly.", 503, "DELIVERY_FAILED"),
        503,
      );
    }

    return response(ApiResponses.success({ emailed, saved }), 201);
  } catch (error) {
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return response(ApiResponses.unauthorized(), 401);
  }

  try {
    const body = await req.json();
    const { id, status } = ContactMessageUpdateSchema.parse(body);

    const message = await prisma.contactMessage.update({
      where: { id },
      data: { status },
    });

    logger.info("Message status updated", { messageId: id, status });
    return response(ApiResponses.success(message));
  } catch (error) {
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return response(ApiResponses.unauthorized(), 401);
  }

  try {
    const body = await req.json();
    const { id } = DeleteSchema.parse(body);

    await prisma.contactMessage.delete({ where: { id } });

    logger.info("Message deleted", { messageId: id });
    return response(ApiResponses.success({ deleted: true }));
  } catch (error) {
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}
