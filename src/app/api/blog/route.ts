import { prisma } from "@/src/lib/prisma";
import { auth } from "@/src/lib/auth";
import { NextResponse, NextRequest } from "next/server";
import { emptyBlogPosts } from "@/src/constants/mock-data";
import { ApiResponses, handleApiError, response } from "@/src/lib/api-response";
import { BlogPostSchema, DeleteSchema } from "@/src/lib/validation";
import { logger } from "@/src/lib/logger";

export async function GET() {
  try {
    const posts = await prisma.blogPost.findMany({
      orderBy: { publishedAt: "desc" },
    });
    return response(ApiResponses.success(posts));
  } catch (error) {
    logger.error("Failed to fetch blog posts", { error });
    return response(ApiResponses.success(emptyBlogPosts));
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return response(ApiResponses.unauthorized(), 401);
  }

  try {
    const body = await req.json();
    const validatedData = BlogPostSchema.parse(body);

    const post = await prisma.blogPost.create({
      data: {
        title: validatedData.title,
        slug: validatedData.slug,
        content: validatedData.content,
        excerpt: validatedData.excerpt,
        image: validatedData.image,
        published: validatedData.published || false,
        publishedAt: validatedData.publishedAt,
      },
    });

    logger.info("Blog post created", { postId: post.id, slug: post.slug });
    return response(ApiResponses.success(post), 201);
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
    const { id, ...updateData } = BlogPostSchema.parse(body);

    if (!id) {
      return response(ApiResponses.badRequest("Blog post ID is required"), 400);
    }

    const post = await prisma.blogPost.update({
      where: { id },
      data: updateData,
    });

    logger.info("Blog post updated", { postId: id });
    return response(ApiResponses.success(post));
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

    await prisma.blogPost.delete({ where: { id } });

    logger.info("Blog post deleted", { postId: id });
    return response(ApiResponses.success({ deleted: true }));
  } catch (error) {
    const [errorResponse, statusCode] = handleApiError(error);
    return response(errorResponse, statusCode);
  }
}
