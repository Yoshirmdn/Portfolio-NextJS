import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { workSchema } from "@/lib/validators";

export async function GET(req: Request) {
  await connection();
  const limit = Number(new URL(req.url).searchParams.get("limit")) || undefined;
  const [data, total] = await Promise.all([
    prisma.work.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      take: limit,
    }),
    prisma.work.count(),
  ]);
  return NextResponse.json({ data, meta: { total } });
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const parsed = workSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validasi gagal", issues: parsed.error.issues },
      { status: 400 },
    );
  }
  try {
    const data = await prisma.work.create({ data: parsed.data });
    return NextResponse.json({ data }, { status: 201 });
  } catch (e) {
    if ((e as { code?: string }).code === "P2002") {
      return NextResponse.json(
        { error: "Slug sudah dipakai" },
        { status: 409 },
      );
    }
    throw e;
  }
}
