require("dotenv/config");

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("🌱 Starting database seed...\n");

  // ==========================================
  // 1. CLEAR EXISTING DATA
  // ==========================================

  console.log("🧹 Clearing existing data...");

  await prisma.borrowing.deleteMany();
  await prisma.member.deleteMany();
  await prisma.book.deleteMany();

  console.log("✅ Existing data cleared.\n");

  // ==========================================
  // 2. CREATE BOOKS
  // ==========================================

  console.log("📚 Creating books...");

  const booksData = [
    {
      title: "Clean Code",
      author: "Robert C. Martin",
      category: "Programming",
      isbn: "9780132350884",
      publisher: "Prentice Hall",
      quantity: 5,
      availableQuantity: 4,
      shelf: "A-01",
      status: "Available",
    },
    {
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt",
      category: "Programming",
      isbn: "9780135957059",
      publisher: "Addison-Wesley",
      quantity: 6,
      availableQuantity: 5,
      shelf: "A-02",
      status: "Available",
    },
    {
      title: "Introduction to Algorithms",
      author: "Thomas H. Cormen",
      category: "Computer Science",
      isbn: "9780262046305",
      publisher: "MIT Press",
      quantity: 4,
      availableQuantity: 3,
      shelf: "A-03",
      status: "Available",
    },
    {
      title: "Design Patterns",
      author: "Erich Gamma",
      category: "Programming",
      isbn: "9780201633610",
      publisher: "Addison-Wesley",
      quantity: 5,
      availableQuantity: 5,
      shelf: "A-04",
      status: "Available",
    },
    {
      title: "JavaScript: The Good Parts",
      author: "Douglas Crockford",
      category: "Programming",
      isbn: "9780596517748",
      publisher: "O'Reilly Media",
      quantity: 4,
      availableQuantity: 3,
      shelf: "A-05",
      status: "Available",
    },
    {
      title: "You Don't Know JS",
      author: "Kyle Simpson",
      category: "Programming",
      isbn: "9781491904244",
      publisher: "O'Reilly Media",
      quantity: 5,
      availableQuantity: 5,
      shelf: "A-06",
      status: "Available",
    },
    {
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      category: "Fiction",
      isbn: "9780547928227",
      publisher: "Houghton Mifflin",
      quantity: 6,
      availableQuantity: 5,
      shelf: "B-01",
      status: "Available",
    },
    {
      title: "1984",
      author: "George Orwell",
      category: "Fiction",
      isbn: "9780451524935",
      publisher: "Signet Classics",
      quantity: 5,
      availableQuantity: 5,
      shelf: "B-02",
      status: "Available",
    },
    {
      title: "Animal Farm",
      author: "George Orwell",
      category: "Fiction",
      isbn: "9780451526342",
      publisher: "Signet Classics",
      quantity: 4,
      availableQuantity: 4,
      shelf: "B-03",
      status: "Available",
    },
    {
      title: "Pride and Prejudice",
      author: "Jane Austen",
      category: "Fiction",
      isbn: "9780141439518",
      publisher: "Penguin Classics",
      quantity: 5,
      availableQuantity: 5,
      shelf: "B-04",
      status: "Available",
    },
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Fiction",
      isbn: "9780062315007",
      publisher: "HarperOne",
      quantity: 7,
      availableQuantity: 7,
      shelf: "B-05",
      status: "Available",
    },
    {
      title: "Things Fall Apart",
      author: "Chinua Achebe",
      category: "Fiction",
      isbn: "9780385474542",
      publisher: "Anchor Books",
      quantity: 6,
      availableQuantity: 5,
      shelf: "B-06",
      status: "Available",
    },
    {
      title: "A Brief History of Time",
      author: "Stephen Hawking",
      category: "Science",
      isbn: "9780553380163",
      publisher: "Bantam",
      quantity: 4,
      availableQuantity: 4,
      shelf: "C-01",
      status: "Available",
    },
    {
      title: "Sapiens",
      author: "Yuval Noah Harari",
      category: "History",
      isbn: "9780062316097",
      publisher: "Harper",
      quantity: 5,
      availableQuantity: 5,
      shelf: "C-02",
      status: "Available",
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      category: "Non-fiction",
      isbn: "9780735211292",
      publisher: "Avery",
      quantity: 8,
      availableQuantity: 7,
      shelf: "C-03",
      status: "Available",
    },
    {
      title: "The Psychology of Money",
      author: "Morgan Housel",
      category: "Business",
      isbn: "9780857197689",
      publisher: "Harriman House",
      quantity: 5,
      availableQuantity: 4,
      shelf: "C-04",
      status: "Available",
    },
    {
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      category: "Business",
      isbn: "9781612681139",
      publisher: "Plata Publishing",
      quantity: 5,
      availableQuantity: 4,
      shelf: "C-05",
      status: "Available",
    },
    {
      title: "Start with Why",
      author: "Simon Sinek",
      category: "Business",
      isbn: "9781591846444",
      publisher: "Portfolio",
      quantity: 4,
      availableQuantity: 4,
      shelf: "C-06",
      status: "Available",
    },
    {
      title: "Deep Work",
      author: "Cal Newport",
      category: "Non-fiction",
      isbn: "9781455586691",
      publisher: "Grand Central Publishing",
      quantity: 6,
      availableQuantity: 5,
      shelf: "D-01",
      status: "Available",
    },
    {
      title: "The Lean Startup",
      author: "Eric Ries",
      category: "Business",
      isbn: "9780307887894",
      publisher: "Crown Business",
      quantity: 5,
      availableQuantity: 5,
      shelf: "D-02",
      status: "Available",
    },
  ];

  const books = {};

  for (const bookData of booksData) {
    const book = await prisma.book.create({
      data: bookData,
    });

    books[book.isbn] = book;
  }

  console.log(`✅ Created ${booksData.length} books.\n`);

  // ==========================================
  // 3. CREATE MEMBERS
  // ==========================================

  console.log("👥 Creating members...");

  const membersData = [
    {
      fullName: "Hana Tesfaye",
      studentId: "STU2024001",
      phone: "+251900000001",
      email: "hana.tesfaye@example.com",
      department: "Computer Science",
      registrationDate: new Date("2026-01-15"),
      status: "Active",
    },
    {
      fullName: "Dawit Alemu",
      studentId: "STU2024002",
      phone: "+251900000002",
      email: "dawit.alemu@example.com",
      department: "Software Engineering",
      registrationDate: new Date("2026-01-16"),
      status: "Active",
    },
    {
      fullName: "Meron Bekele",
      studentId: "STU2024003",
      phone: "+251900000003",
      email: "meron.bekele@example.com",
      department: "Information Technology",
      registrationDate: new Date("2026-01-18"),
      status: "Active",
    },
    {
      fullName: "Abel Girma",
      studentId: "STU2024004",
      phone: "+251900000004",
      email: "abel.girma@example.com",
      department: "Computer Science",
      registrationDate: new Date("2026-01-20"),
      status: "Active",
    },
    {
      fullName: "Rahel Tadesse",
      studentId: "STU2024005",
      phone: "+251900000005",
      email: "rahel.tadesse@example.com",
      department: "Electrical Engineering",
      registrationDate: new Date("2026-01-22"),
      status: "Active",
    },
    {
      fullName: "Samuel Yohannes",
      studentId: "STU2024006",
      phone: "+251900000006",
      email: "samuel.yohannes@example.com",
      department: "Mechanical Engineering",
      registrationDate: new Date("2026-01-25"),
      status: "Active",
    },
    {
      fullName: "Bethlehem Worku",
      studentId: "STU2024007",
      phone: "+251900000007",
      email: "bethlehem.worku@example.com",
      department: "Computer Engineering",
      registrationDate: new Date("2026-01-27"),
      status: "Active",
    },
    {
      fullName: "Natnael Kebede",
      studentId: "STU2024008",
      phone: "+251900000008",
      email: "natnael.kebede@example.com",
      department: "Information Technology",
      registrationDate: new Date("2026-02-01"),
      status: "Suspended",
    },
    {
      fullName: "Selam Gebre",
      studentId: "STU2024009",
      phone: "+251900000009",
      email: "selam.gebre@example.com",
      department: "Software Engineering",
      registrationDate: new Date("2026-02-05"),
      status: "Active",
    },
    {
      fullName: "Daniel Mekonnen",
      studentId: "STU2024010",
      phone: "+251900000010",
      email: "daniel.mekonnen@example.com",
      department: "Computer Science",
      registrationDate: new Date("2026-02-10"),
      status: "Inactive",
    },
  ];

  const members = {};

  for (const memberData of membersData) {
    const member = await prisma.member.create({
      data: memberData,
    });

    members[member.studentId] = member;
  }

  console.log(`✅ Created ${membersData.length} members.\n`);

  // ==========================================
  // 4. CREATE BORROWINGS
  // ==========================================

  console.log("📖 Creating borrowing records...");

  const borrowingsData = [
    // 1
    {
      memberId: members["STU2024001"].id,
      bookId: books["9780132350884"].id,
      borrowDate: new Date("2026-08-10"),
      dueDate: new Date("2026-08-24"),
      returnDate: null,
      status: "Borrowed",
    },

    // 2
    {
      memberId: members["STU2024002"].id,
      bookId: books["9780135957059"].id,
      borrowDate: new Date("2026-08-05"),
      dueDate: new Date("2026-08-19"),
      returnDate: null,
      status: "Overdue",
    },

    // 3
    {
      memberId: members["STU2024003"].id,
      bookId: books["9780547928227"].id,
      borrowDate: new Date("2026-08-12"),
      dueDate: new Date("2026-08-26"),
      returnDate: null,
      status: "Borrowed",
    },

    // 4
    {
      memberId: members["STU2024004"].id,
      bookId: books["9780451524935"].id,
      borrowDate: new Date("2026-07-20"),
      dueDate: new Date("2026-08-03"),
      returnDate: new Date("2026-08-01"),
      status: "Returned",
    },

    // 5
    {
      memberId: members["STU2024005"].id,
      bookId: books["9780735211292"].id,
      borrowDate: new Date("2026-08-14"),
      dueDate: new Date("2026-08-28"),
      returnDate: null,
      status: "Borrowed",
    },

    // 6
    {
      memberId: members["STU2024006"].id,
      bookId: books["9780062316097"].id,
      borrowDate: new Date("2026-07-15"),
      dueDate: new Date("2026-07-29"),
      returnDate: new Date("2026-08-02"),
      status: "Returned",
    },

    // 7
    {
      memberId: members["STU2024007"].id,
      bookId: books["9780596517748"].id,
      borrowDate: new Date("2026-08-08"),
      dueDate: new Date("2026-08-22"),
      returnDate: null,
      status: "Borrowed",
    },

    // 8
    {
      memberId: members["STU2024008"].id,
      bookId: books["9781612681139"].id,
      borrowDate: new Date("2026-07-25"),
      dueDate: new Date("2026-08-08"),
      returnDate: null,
      status: "Overdue",
    },

    // 9
    {
      memberId: members["STU2024009"].id,
      bookId: books["9781455586691"].id,
      borrowDate: new Date("2026-08-16"),
      dueDate: new Date("2026-08-30"),
      returnDate: null,
      status: "Borrowed",
    },

    // 10
    {
      memberId: members["STU2024010"].id,
      bookId: books["9780062315007"].id,
      borrowDate: new Date("2026-07-10"),
      dueDate: new Date("2026-07-24"),
      returnDate: new Date("2026-07-22"),
      status: "Returned",
    },

    // 11
    {
      memberId: members["STU2024001"].id,
      bookId: books["9780201633610"].id,
      borrowDate: new Date("2026-08-01"),
      dueDate: new Date("2026-08-15"),
      returnDate: new Date("2026-08-14"),
      status: "Returned",
    },

    // 12
    {
      memberId: members["STU2024002"].id,
      bookId: books["9780262046305"].id,
      borrowDate: new Date("2026-08-17"),
      dueDate: new Date("2026-08-31"),
      returnDate: null,
      status: "Borrowed",
    },

    // 13
    {
      memberId: members["STU2024003"].id,
      bookId: books["9780385474542"].id,
      borrowDate: new Date("2026-07-30"),
      dueDate: new Date("2026-08-13"),
      returnDate: null,
      status: "Overdue",
    },

    // 14
    {
      memberId: members["STU2024004"].id,
      bookId: books["9780857197689"].id,
      borrowDate: new Date("2026-08-11"),
      dueDate: new Date("2026-08-25"),
      returnDate: null,
      status: "Borrowed",
    },

    // 15
    {
      memberId: members["STU2024005"].id,
      bookId: books["9780553380163"].id,
      borrowDate: new Date("2026-07-18"),
      dueDate: new Date("2026-08-01"),
      returnDate: new Date("2026-07-30"),
      status: "Returned",
    },
  ];

  for (const borrowingData of borrowingsData) {
    await prisma.borrowing.create({
      data: borrowingData,
    });
  }

  console.log(`✅ Created ${borrowingsData.length} borrowing records.\n`);

  // ==========================================
  // 5. SUMMARY
  // ==========================================

  const bookCount = await prisma.book.count();
  const memberCount = await prisma.member.count();
  const borrowingCount = await prisma.borrowing.count();

  const borrowedCount = await prisma.borrowing.count({
    where: {
      status: "Borrowed",
    },
  });

  const returnedCount = await prisma.borrowing.count({
    where: {
      status: "Returned",
    },
  });

  const overdueCount = await prisma.borrowing.count({
    where: {
      status: "Overdue",
    },
  });

  console.log("==========================================");
  console.log("🎉 DATABASE SEED COMPLETED SUCCESSFULLY!");
  console.log("==========================================");
  console.log(`📚 Books:       ${bookCount}`);
  console.log(`👥 Members:     ${memberCount}`);
  console.log(`📖 Borrowings:  ${borrowingCount}`);
  console.log("------------------------------------------");
  console.log(`🟢 Borrowed:    ${borrowedCount}`);
  console.log(`🔵 Returned:    ${returnedCount}`);
  console.log(`🔴 Overdue:     ${overdueCount}`);
  console.log("==========================================\n");
}

main()
  .catch((error) => {
    console.error("❌ Seed failed:");
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });