import prisma from "../db/prisma.js";

const targets = {
  Luffy: { x: 0.52, y: 0.16 },
  Jimbe: { x: 0.56, y: 0.36 },
  Aokiji: { x: 0.79, y: 0.88 },
};

async function main() {
  for (const [name, { x, y }] of Object.entries(targets)) {
    await prisma.character.upsert({
      where: { name },
      update: { x, y },
      create: { name, x, y },
    });
  }

  console.log(`Seeded ${Object.keys(targets).length} characters`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
