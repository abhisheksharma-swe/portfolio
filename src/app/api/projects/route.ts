import { prisma } from "@/src/lib/prisma";
import { auth } from "@/src/lib/auth";
import { NextResponse, NextRequest } from "next/server";
import { emptyProjects } from "@/src/constants/mock-data";
import { ApiResponses, handleApiError, response } from "@/src/lib/api-response";
import { ProjectSchema, DeleteSchema } from "@/src/lib/validation";
import { logger } from "@/src/lib/logger";

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { order: "asc" },
    });
    return response(ApiResponses.success(projects));
  } catch (error) {
    logger.error("Failed to fetch projects", { error });
    return response(ApiResponses.success(emptyProjects));
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return response(ApiResponses.unauthorized(), 401);
  }

  try {
    const body = await req.json();
    const validatedData = ProjectSchema.parse(body);

    const project = await prisma.project.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        image: validatedData.image,
        technologies: validatedData.technologies || [],
        liveUrl: validatedData.liveUrl,
        githubUrl: validatedData.githubUrl,
        featured: validatedData.featured || false,
        order: validatedData.order || 0,
      },
    });

    logger.info("Project created", { projectId: project.id, title: project.title });
    return response(ApiResponses.success(project), 201);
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
    const { id, ...updateData } = ProjectSchema.parse(body);

    if (!id) {
      return response(ApiResponses.badRequest("Project ID is required"), 400);
    }

    const project = await prisma.project.update({
      where: { id },
      data: updateData,
    });

    logger.info("Project updated", { projectId: id });
    return response(ApiResponses.success(project));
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

    await prisma.project.delete({ where: { id } });

    logger.info("Project deleted", { projectId: id });
    return response(ApiResponses.success({ deleted: true }));
  } catch (error) {
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}
