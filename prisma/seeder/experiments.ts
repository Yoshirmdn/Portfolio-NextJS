import { prisma } from "./client";
import { experiments } from "../../data/break";

export async function seedExperiments() {
  await prisma.experiment.deleteMany();
  await prisma.experiment.createMany({
    data: experiments.map((e, order) => ({
      title: e.title,
      year: e.year,
      tool: e.tool,
      cover: e.cover,
      order,
    })),
  });
  console.log(`experiments: ${experiments.length}`);
}
