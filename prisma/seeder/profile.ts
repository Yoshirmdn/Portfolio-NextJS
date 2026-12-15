import { prisma } from "./client";
import { profile } from "../../data/profile";

export async function seedProfile() {
  await prisma.profile.upsert({
    where: { id: 1 },
    update: { ...profile },
    create: { id: 1, ...profile },
  });
  console.log("profile: 1");
}
