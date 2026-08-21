const express = require("express");

const router = express.Router();

const {
  getBorrowings,
  getBorrowingById,
  borrowBook,
  returnBook,
  getOverdueBorrowings
} = require("../controllers/borrowingController");

// IMPORTANT: /overdue before /:id
router.get("/overdue", getOverdueBorrowings);

router.get("/", getBorrowings);

router.get("/:id", getBorrowingById);

router.post("/", borrowBook);

router.put("/:id/return", returnBook);

module.exports = router;