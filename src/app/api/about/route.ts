import { prisma } from "@/src/lib/prisma";
import { auth } from "@/src/lib/auth";
import { NextResponse, NextRequest } from "next/server";
import { emptyAbout } from "@/src/constants/mock-data";
import { ApiResponses, handleApiError, response } from "@/src/lib/api-response";
import { AboutSchema } from "@/src/lib/validation";
import { logger } from "@/src/lib/logger";

export async function GET() {
  try {
    const about = await prisma.about.findFirst();
    return response(ApiResponses.success(about || emptyAbout));
  } catch (error) {
    logger.error("Failed to fetch about", { error });
    return response(ApiResponses.success(emptyAbout));
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return response(ApiResponses.unauthorized(), 401);
  }

  try {
    const body = await req.json();
    const normalizedBody = {
      ...body,
      profileImage:
        typeof body.profileImage === "string" && !body.profileImage.trim()
          ? undefined
          : body.profileImage,
      resume:
        typeof body.resume === "string" && !body.resume.trim()
          ? undefined
          : body.resume,
    };

    const validatedData = AboutSchema.parse(normalizedBody);

    // Get existing about record
    const existing = await prisma.about.findFirst();

    let about;
    if (existing) {
      about = await prisma.about.update({
        where: { id: existing.id },
        data: validatedData,
      });
      logger.info("About section updated", { aboutId: about.id });
    } else {
      about = await prisma.about.create({
        data: validatedData,
      });
      logger.info("About section created", { aboutId: about.id });
    }

    return response(ApiResponses.success(about), 201);
  } catch (error) {
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}
