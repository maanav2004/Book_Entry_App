import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Book from "./models/Book.js";

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://127.0.0.1:27017/bookdatabase")
  .then(() => {
    console.log("mongodb connected successfully");
  })
  .catch((err) => err);

app.get("/books", (req, res) => {
  Book.find()
    .then((books) => {
      res.json(books);
    })
    .catch((err) => {
      console.error(err);
    });
});

app.post("/books", async (req, res) => {
  Book.create(req.body)
    .then(() => {
      res.send("Book added successfully");
    })
    .catch((err) => {
      console.error(err);
    });
});

app.get("/book/:id", (req, res) => {
  Book.findById(req.params.id)
    .then((book) => {
      if (!book) return res.status(404).json({ message: "Book not found" });
      res.json(book);
    })
    .catch((err) => res.status(500).json(err));
});

app.put("/books/:id", (req, res) => {
  Book.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((updatedBook) => {
      if (!updatedBook)
        return res.status(404).json({ message: "Book not found" });
      res.json({ message: "Book updated successfully", updatedBook });
    })
    .catch((err) => res.status(500).json(err));
});

app.delete("/books/:id", (req, res) => {
  Book.findByIdAndDelete(req.params.id)
    .then((deletedBook) => {
      if (!deletedBook)
        return res.status(404).json({ message: "Book not found" });
      res.json({ message: "Book deleted successfully" });
    })
    .catch((err) => res.status(500).json(err));
});

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
