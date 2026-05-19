const express = require("express");

const router = express.Router();

const {
  createBook,
  getBooks,
  getSingleBook,
  deleteBook,
  updateBook,
} = require("../controllers/bookController");

// Create Book
router.post("/", createBook);

// Get All Books
router.get("/", getBooks);

// Get Single Book
router.get("/:id", getSingleBook);

// Update Book
router.put("/:id", updateBook);

// Delete Book
router.delete("/:id", deleteBook);

module.exports = router;