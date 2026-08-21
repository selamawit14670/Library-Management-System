const prisma = require("./config/prisma");

async function testDatabase() {
  try {
    const books = await prisma.book.findMany();

    console.log("✅ Prisma connected successfully!");
    console.log("Books:", books);
  } catch (error) {
    console.error("❌ Prisma connection failed:");
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();