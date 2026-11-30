import { NextRequest } from "next/server";
import { ApiResponses, handleApiError, response } from "@/src/lib/api-response";
import { ContactMessageSchema } from "@/src/lib/validation";
import { logger } from "@/src/lib/logger";
import { isMailConfigured, sendContactEmail } from "@/src/lib/mailer";
import { checkRateLimit, RATE_LIMIT_PRESETS } from "@/src/lib/rate-limit";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded ? forwarded.split(",")[0].trim() : request.headers.get("x-real-ip") || "unknown";
}

/** Public contact form: validates the message and delivers it by email. */
export async function POST(req: NextRequest) {
  const clientIp = getClientIp(req);

  if (!checkRateLimit(`contact:${clientIp}`, RATE_LIMIT_PRESETS.CONTACT)) {
    logger.warn(`Rate limit exceeded for contact form from ${clientIp}`);
    return response(ApiResponses.tooManyRequests(), 429);
  }

  try {
    const data = ContactMessageSchema.parse(await req.json());

    if (isMailConfigured()) {
      try {
        await sendContactEmail(data);
        return response(ApiResponses.success({ emailed: true }), 201);
      } catch (error) {
        logger.error("Failed to email contact message", { error: String(error) });
      }
    }

    return response(
      ApiResponses.error("Your message could not be sent. Please email me directly.", 503, "DELIVERY_FAILED"),
      503,
    );
  } catch (error) {
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}
