import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { workSchema } from "@/lib/validators";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_: Request, { params }: Ctx) {
  await connection();
  const { slug } = await params;
  const data = await prisma.work.findUnique({ where: { slug } });
  if (!data) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data });
}

export async function PUT(req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { slug } = await params;
  const parsed = workSchema.partial().safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validasi gagal", issues: parsed.error.issues },
      { status: 400 },
    );
  }
  try {
    const data = await prisma.work.update({
      where: { slug },
      data: parsed.data,
    });
    return NextResponse.json({ data });
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code === "P2025")
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (code === "P2002")
      return NextResponse.json(
        { error: "Slug sudah dipakai" },
        { status: 409 },
      );
    throw e;
  }
}

export async function DELETE(_: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { slug } = await params;
  try {
    await prisma.work.delete({ where: { slug } });
    return NextResponse.json({ data: { ok: true } });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
