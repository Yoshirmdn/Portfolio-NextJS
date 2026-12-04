import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { experimentSchema } from "@/lib/validators";

export async function GET() {
  await connection();
  const [data, total] = await Promise.all([
    prisma.experiment.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    }),
    prisma.experiment.count(),
  ]);
  return NextResponse.json({ data, meta: { total } });
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const parsed = experimentSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validasi gagal", issues: parsed.error.issues },
      { status: 400 },
    );
  }
  const data = await prisma.experiment.create({ data: parsed.data });
  return NextResponse.json({ data }, { status: 201 });
}
