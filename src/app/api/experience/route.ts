import { prisma } from "@/src/lib/prisma";
import { auth } from "@/src/lib/auth";
import { NextResponse, NextRequest } from "next/server";
import { emptyExperience } from "@/src/constants/mock-data";
import { ApiResponses, handleApiError, response } from "@/src/lib/api-response";
import { ExperienceSchema, DeleteSchema } from "@/src/lib/validation";
import { logger } from "@/src/lib/logger";

export async function GET() {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: { order: "asc" },
    });
    return response(ApiResponses.success(experiences));
  } catch (error) {
    logger.error("Failed to fetch experiences", { error });
    return response(ApiResponses.success(emptyExperience));
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return response(ApiResponses.unauthorized(), 401);
  }

  try {
    const body = await req.json();
    const validatedData = ExperienceSchema.parse(body);

    const experience = await prisma.experience.create({
      data: {
        title: validatedData.title,
        company: validatedData.company,
        location: validatedData.location,
        description: validatedData.description,
        startDate: validatedData.startDate,
        endDate: validatedData.endDate,
        isCurrently: validatedData.isCurrently || false,
        order: validatedData.order || 0,
      },
    });

    logger.info("Experience created", { experienceId: experience.id, company: experience.company });
    return response(ApiResponses.success(experience), 201);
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
    const { id, ...updateData } = ExperienceSchema.parse(body);

    if (!id) {
      return response(ApiResponses.badRequest("Experience ID is required"), 400);
    }

    const experience = await prisma.experience.update({
      where: { id },
      data: updateData,
    });

    logger.info("Experience updated", { experienceId: id });
    return response(ApiResponses.success(experience));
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

    await prisma.experience.delete({ where: { id } });

    logger.info("Experience deleted", { experienceId: id });
    return response(ApiResponses.success({ deleted: true }));
  } catch (error) {
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}
