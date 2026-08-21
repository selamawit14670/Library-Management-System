const prisma = require("../config/prisma");

const BORROWING_DAYS = 7;

// ==========================================
// Helper: Calculate due date
// ==========================================

const calculateDueDate = (borrowDate) => {
  const date = new Date(borrowDate);

  date.setDate(date.getDate() + BORROWING_DAYS);

  return date;
};

// ==========================================
// Helper: Get borrowing status
// ==========================================

const getBorrowingStatus = (borrowing) => {
  if (borrowing.returnDate) {
    return "Returned";
  }

  const today = new Date();
  const dueDate = new Date(borrowing.dueDate);

  if (today > dueDate) {
    return "Overdue";
  }

  return "Borrowed";
};

// ==========================================
// GET ALL BORROWINGS
// GET /api/borrowings
// ==========================================

const getBorrowings = async (req, res) => {
  try {
    const borrowings = await prisma.borrowing.findMany({
      include: {
        member: true,
        book: true,
      },
      orderBy: {
        id: "desc",
      },
    });

    const results = borrowings.map((borrowing) => ({
      ...borrowing,

      status: getBorrowingStatus(borrowing),

      member: borrowing.member
        ? {
            id: borrowing.member.id,
            fullName: borrowing.member.fullName,
            studentId: borrowing.member.studentId,
          }
        : null,

      book: borrowing.book
        ? {
            id: borrowing.book.id,
            title: borrowing.book.title,
            author: borrowing.book.author,
          }
        : null,
    }));

    res.status(200).json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error("Get borrowings error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch borrowings",
    });
  }
};

// ==========================================
// GET ONE BORROWING
// GET /api/borrowings/:id
// ==========================================

const getBorrowingById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const borrowing = await prisma.borrowing.findUnique({
      where: {
        id: id,
      },
      include: {
        member: true,
        book: true,
      },
    });

    if (!borrowing) {
      return res.status(404).json({
        success: false,
        message: "Borrowing record not found",
      });
    }

    res.status(200).json({
      success: true,

      data: {
        ...borrowing,

        status: getBorrowingStatus(borrowing),

        member: borrowing.member || null,

        book: borrowing.book || null,
      },
    });
  } catch (error) {
    console.error("Get borrowing error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch borrowing record",
    });
  }
};

// ==========================================
// BORROW A BOOK
// POST /api/borrowings
// ==========================================

const borrowBook = async (req, res) => {
  try {
    const { memberId, bookId } = req.body;

    // ------------------------------------------
    // 1. Validate required fields
    // ------------------------------------------

    if (!memberId || !bookId) {
      return res.status(400).json({
        success: false,
        message: "Member ID and Book ID are required",
      });
    }

    const memberIdNumber = Number(memberId);
    const bookIdNumber = Number(bookId);

    // ------------------------------------------
    // 2. Check member
    // ------------------------------------------

    const member = await prisma.member.findUnique({
      where: {
        id: memberIdNumber,
      },
    });

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member does not exist",
      });
    }

    // ------------------------------------------
    // 3. Check book
    // ------------------------------------------

    const book = await prisma.book.findUnique({
      where: {
        id: bookIdNumber,
      },
    });

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book does not exist",
      });
    }

    // ------------------------------------------
    // 4. Check availability
    // ------------------------------------------

    if (book.availableQuantity <= 0) {
      return res.status(400).json({
        success: false,
        message:
          "This book is unavailable because there are no available copies",
      });
    }

    // ------------------------------------------
    // 5. Check if member already borrowed
    // ------------------------------------------

    const alreadyBorrowed = await prisma.borrowing.findFirst({
      where: {
        memberId: memberIdNumber,
        bookId: bookIdNumber,
        returnDate: null,
      },
    });

    if (alreadyBorrowed) {
      return res.status(400).json({
        success: false,
        message: "This member has already borrowed this book",
      });
    }

    // ------------------------------------------
    // 6. Calculate dates
    // ------------------------------------------

    const borrowDate = new Date();

    const dueDate = calculateDueDate(borrowDate);

    // ------------------------------------------
    // 7. Transaction
    // ------------------------------------------

    const result = await prisma.$transaction(async (tx) => {
      // Create borrowing
      const borrowing = await tx.borrowing.create({
        data: {
          memberId: memberIdNumber,
          bookId: bookIdNumber,
          borrowDate,
          dueDate,
          status: "Borrowed",
        },
        include: {
          member: true,
          book: true,
        },
      });

      // Decrease available books
      await tx.book.update({
        where: {
          id: bookIdNumber,
        },
        data: {
          availableQuantity: {
            decrement: 1,
          },
        },
      });

      return borrowing;
    });

    // ------------------------------------------
    // Response
    // ------------------------------------------

    res.status(201).json({
      success: true,
      message: "Book borrowed successfully",
      data: result,
    });
  } catch (error) {
    console.error("Borrow book error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to borrow book",
    });
  }
};

// ==========================================
// RETURN BOOK
// PUT /api/borrowings/:id/return
// ==========================================

const returnBook = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // ------------------------------------------
    // 1. Find borrowing
    // ------------------------------------------

    const borrowing = await prisma.borrowing.findUnique({
      where: {
        id: id,
      },
      include: {
        book: true,
        member: true,
      },
    });

    if (!borrowing) {
      return res.status(404).json({
        success: false,
        message: "Borrowing record not found",
      });
    }

    // ------------------------------------------
    // 2. Check already returned
    // ------------------------------------------

    if (borrowing.returnDate) {
      return res.status(400).json({
        success: false,
        message: "This book has already been returned",
      });
    }

    // ------------------------------------------
    // 3. Transaction
    // ------------------------------------------

    const result = await prisma.$transaction(async (tx) => {
      // Update borrowing
      const updatedBorrowing = await tx.borrowing.update({
        where: {
          id: id,
        },

        data: {
          returnDate: new Date(),
          status: "Returned",
        },

        include: {
          member: true,
          book: true,
        },
      });

      // Increase available quantity
      await tx.book.update({
        where: {
          id: borrowing.bookId,
        },

        data: {
          availableQuantity: {
            increment: 1,
          },
        },
      });

      return updatedBorrowing;
    });

    // ------------------------------------------
    // Response
    // ------------------------------------------

    res.status(200).json({
      success: true,
      message: "Book returned successfully",
      data: result,
    });
  } catch (error) {
    console.error("Return book error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to return book",
    });
  }
};

// ==========================================
// GET OVERDUE BORROWINGS
// GET /api/borrowings/overdue
// ==========================================

const getOverdueBorrowings = async (req, res) => {
  try {
    const borrowings = await prisma.borrowing.findMany({
      where: {
        returnDate: null,
      },

      include: {
        member: true,
        book: true,
      },

      orderBy: {
        dueDate: "asc",
      },
    });

    const results = borrowings
      .filter((borrowing) => {
        return getBorrowingStatus(borrowing) === "Overdue";
      })
      .map((borrowing) => ({
        ...borrowing,

        status: "Overdue",

        member: borrowing.member || null,

        book: borrowing.book || null,
      }));

    res.status(200).json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error("Get overdue borrowings error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch overdue borrowings",
    });
  }
};

// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
  getBorrowings,
  getBorrowingById,
  borrowBook,
  returnBook,
  getOverdueBorrowings,
};