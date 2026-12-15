import { prisma } from "./client";
import { works } from "../../data/works";

export async function seedWorks() {
  for (const [order, w] of works.entries()) {
    await prisma.work.upsert({
      where: { slug: w.slug },
      update: { ...w, order },
      create: { ...w, order },
    });
  }
  await prisma.work.deleteMany({
    where: { slug: { notIn: works.map((w) => w.slug) } },
  });
  console.log(`works: ${works.length}`);
}
