import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";
dotenv.config();

const prisma = new PrismaClient();

async function main() {
  await prisma.enrollment.deleteMany();
  await prisma.course.deleteMany();
  await prisma.user.deleteMany();

  const alice = await prisma.user.create({ data: { name: "Alice" } });
  const bob = await prisma.user.create({ data: { name: "Bob" } });

  const courses = await prisma.course.createMany({
    data: [
      { title: "Math 101", description: "Basic algebra and problem solving" },
      { title: "History 202", description: "Modern world history" },
      { title: "Biology 303", description: "Cell biology basics" },
    ],
  });

  console.log({ alice, bob, courses });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
