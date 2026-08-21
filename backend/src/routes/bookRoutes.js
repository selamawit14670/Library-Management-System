const express = require("express");

const {
  getAllBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
  searchBooks,
  getBooksByCategory
} = require("../controllers/bookController");

const router = express.Router();

// Search
router.get("/search", searchBooks);

// Category filter
router.get("/category/:category", getBooksByCategory);

// Get all books
router.get("/", getAllBooks);

// Get one book
router.get("/:id", getBookById);

// Add book
router.post("/", addBook);

// Update book
router.put("/:id", updateBook);

// Delete book
router.delete("/:id", deleteBook);

module.exports = router;