const prisma = require("../config/prisma");

// ==========================================
// GET ALL BOOKS
// GET /api/books
// ==========================================

const getAllBooks = async (req, res) => {
  try {
    const books = await prisma.book.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    console.error("Get books error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch books",
    });
  }
};

// ==========================================
// GET BOOK BY ID
// GET /api/books/:id
// ==========================================

const getBookById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    const book = await prisma.book.findUnique({
      where: {
        id,
      },
    });

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    console.error("Get book error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch book",
    });
  }
};

// ==========================================
// POST /api/books
// ==========================================

const addBook = async (req, res) => {
  try {
    const {
      title,
      author,
      category,
      isbn,
      publisher,
      quantity,
      availableQuantity,
      shelf,
    } = req.body;

    if (
      !title ||
      !author ||
      !category ||
      !isbn ||
      !publisher ||
      quantity === undefined ||
      availableQuantity === undefined ||
      !shelf
    ) {
      return res.status(400).json({
        success: false,
        message: "All book fields are required",
      });
    }

    const existingBook = await prisma.book.findUnique({
      where: {
        isbn,
      },
    });

    if (existingBook) {
      return res.status(409).json({
        success: false,
        message: "A book with this ISBN already exists",
      });
    }

    const newBook = await prisma.book.create({
      data: {
        title,
        author,
        category,
        isbn,
        publisher,
        quantity: Number(quantity),
        availableQuantity: Number(availableQuantity),
        shelf,
        status:
          Number(availableQuantity) > 0
            ? "Available"
            : "Unavailable",
      },
    });

    res.status(201).json({
      success: true,
      message: "Book added successfully",
      data: newBook,
    });
  } catch (error) {
    console.error("Add book error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to add book",
    });
  }
};

// ==========================================
// PUT /api/books/:id
// ==========================================

const updateBook = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    const existingBook = await prisma.book.findUnique({
      where: {
        id,
      },
    });

    if (!existingBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    const {
      title,
      author,
      category,
      isbn,
      publisher,
      quantity,
      availableQuantity,
      shelf,
    } = req.body;

    const newAvailableQuantity =
      availableQuantity !== undefined
        ? Number(availableQuantity)
        : existingBook.availableQuantity;

    const updatedBook = await prisma.book.update({
      where: {
        id,
      },
      data: {
        ...(title !== undefined && { title }),
        ...(author !== undefined && { author }),
        ...(category !== undefined && { category }),
        ...(isbn !== undefined && { isbn }),
        ...(publisher !== undefined && { publisher }),
        ...(quantity !== undefined && {
          quantity: Number(quantity),
        }),
        ...(availableQuantity !== undefined && {
          availableQuantity: Number(availableQuantity),
        }),
        ...(shelf !== undefined && { shelf }),

        status:
          newAvailableQuantity > 0
            ? "Available"
            : "Unavailable",
      },
    });

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: updatedBook,
    });
  } catch (error) {
    console.error("Update book error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update book",
    });
  }
};

// ==========================================
// DELETE /api/books/:id
// ==========================================

const deleteBook = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    const existingBook = await prisma.book.findUnique({
      where: {
        id,
      },
    });

    if (!existingBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    const deletedBook = await prisma.book.delete({
      where: {
        id,
      },
    });

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      data: deletedBook,
    });
  } catch (error) {
    console.error("Delete book error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete book",
    });
  }
};

// ==========================================
// SEARCH BOOKS
// GET /api/books/search?q=atomic
// ==========================================

const searchBooks = async (req, res) => {
  try {
    const query = req.query.q?.trim();

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const books = await prisma.book.findMany({
      where: {
        OR: [
          {
            title: {
              contains: query,
              mode: "insensitive",
            },
          },
          {
            author: {
              contains: query,
              mode: "insensitive",
            },
          },
          {
            isbn: {
              contains: query,
              mode: "insensitive",
            },
          },
        ],
      },
    });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    console.error("Search books error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to search books",
    });
  }
};

// ==========================================
// GET BOOKS BY CATEGORY
// GET /api/books/category/:category
// ==========================================

const getBooksByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const books = await prisma.book.findMany({
      where: {
        category: {
          equals: category,
          mode: "insensitive",
        },
      },
    });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    console.error("Category books error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch books by category",
    });
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
  searchBooks,
  getBooksByCategory,
};