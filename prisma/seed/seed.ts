import "dotenv/config";
import { PrismaClient } from "../../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { profile } from "../../data/profile";
import { works } from "../../data/works";
import { experiments } from "../../data/break";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

async function main() {
  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, ...profile },
  });

  for (const [i, w] of works.entries()) {
    await prisma.work.upsert({
      where: { slug: w.slug },
      update: {},
      create: { ...w, order: i },
    });
  }

  if ((await prisma.experiment.count()) === 0) {
    await prisma.experiment.createMany({
      data: experiments.map((e, i) => ({
        title: e.title,
        year: e.year,
        tool: e.tool,
        cover: e.cover,
        order: i,
      })),
    });
  }
}

main().finally(() => prisma.$disconnect());
