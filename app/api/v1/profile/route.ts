import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { profileSchema } from "@/lib/validators";
import { profile as fallback } from "@/data/profile";

export async function GET() {
  await connection();
  const data =
    (await prisma.profile.findUnique({ where: { id: 1 } })) ?? fallback;
  return NextResponse.json({ data });
}

export async function PUT(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const parsed = profileSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validasi gagal", issues: parsed.error.issues },
      { status: 400 },
    );
  }
  const data = await prisma.profile.upsert({
    where: { id: 1 },
    update: parsed.data,
    create: { id: 1, ...parsed.data },
  });
  return NextResponse.json({ data });
}
