import { prisma } from "@/src/lib/prisma";
import { auth } from "@/src/lib/auth";
import { NextResponse } from "next/server";
import { emptyAbout } from "@/src/constants/mock-data";

export async function GET() {
  try {
    const about = await prisma.about.findFirst();
    return NextResponse.json(about || emptyAbout);
  } catch (error) {
    // Return empty state if database is not available
    return NextResponse.json(emptyAbout);
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await req.json();
    const about = await prisma.about.upsert({
      where: { id: data.id || "" },
      update: data,
      create: data,
    });
    return NextResponse.json(about);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update about" }, { status: 500 });
  }
}
