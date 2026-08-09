import { prisma } from "@/src/lib/prisma";
import { auth } from "@/src/lib/auth";
import { NextResponse, NextRequest } from "next/server";
import { emptySkills } from "@/src/constants/mock-data";
import { ApiResponses, handleApiError, response } from "@/src/lib/api-response";
import { SkillSchema, DeleteSchema } from "@/src/lib/validation";
import { logger } from "@/src/lib/logger";

export async function GET() {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: { order: "asc" },
    });
    return response(ApiResponses.success(skills));
  } catch (error) {
    logger.error("Failed to fetch skills", { error });
    return response(ApiResponses.success(emptySkills));
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return response(ApiResponses.unauthorized(), 401);
  }

  try {
    const body = await req.json();
    const validatedData = SkillSchema.parse(body);

    const skill = await prisma.skill.create({
      data: {
        name: validatedData.name,
        category: validatedData.category,
        proficiency: validatedData.proficiency,
        yearsOfExperience: validatedData.yearsOfExperience,
        order: validatedData.order || 0,
      },
    });

    logger.info("Skill created", { skillId: skill.id, name: skill.name });
    return response(ApiResponses.success(skill), 201);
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
    const { id, ...updateData } = SkillSchema.parse(body);

    if (!id) {
      return response(ApiResponses.badRequest("Skill ID is required"), 400);
    }

    const skill = await prisma.skill.update({
      where: { id },
      data: updateData,
    });

    logger.info("Skill updated", { skillId: id });
    return response(ApiResponses.success(skill));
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

    await prisma.skill.delete({ where: { id } });

    logger.info("Skill deleted", { skillId: id });
    return response(ApiResponses.success({ deleted: true }));
  } catch (error) {
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}
