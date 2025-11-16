const express = require("express");
const router = express.Router();
const validateBook = require("../middlewares/validateBook");

let books = [];
let nextId = 1;

// GET semua buku
router.get("/", (req, res) => {
  res.json(books);
});

// POST buku baru
router.post("/", validateBook, (req, res) => {
  const { title, author, year, coverImage } = req.body;

  if (books.length === 0) {
    nextId = 1;
  }

  const book = {
    id: nextId++,
    title,
    author,
    year: year || null,
    coverImage: coverImage || null,
  };

  books.push(book);

  res.status(201).json(book);
});

// GET buku by ID
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  res.json(book);
});

// PUT update buku
router.put("/:id", validateBook, (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) return res.status(404).json({ message: "Book not found" });

  const { title, author, year, coverImage } = req.body;

  books[index] = {
    id,
    title,
    author,
    year: year || null,
    coverImage: coverImage || null,
  };

  res.json(books[index]);
});

// DELETE buku
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) return res.status(404).json({ message: "Book not found" });

  const removed = books.splice(index, 1)[0];

  if (books.length === 0) {
    nextId = 1;
  }

  res.json({ message: "Book deleted", book: removed });
});

module.exports = router;
