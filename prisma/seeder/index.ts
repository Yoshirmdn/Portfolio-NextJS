import { prisma } from "./client";
import { seedProfile } from "./profile";
import { seedWorks } from "./works";
import { seedExperiments } from "./experiments";

async function main() {
  await seedProfile();
  await seedWorks();
  await seedExperiments();
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
