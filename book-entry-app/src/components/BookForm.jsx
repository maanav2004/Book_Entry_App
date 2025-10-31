import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./BookForm.css";

function BookForm() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setBook({ ...book, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    axios
      .post("http://localhost:5000/books", book)
      .then(() => {
        alert("Book added successfully!");
        setBook({ title: "", author: "", genre: "" });
      })
      .catch((error) => {
        console.log("Error adding book:", error);
      });
  };

  return (
    <div>
      <h2>Add New Book</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="input-box"
          type="text"
          name="title"
          placeholder="Enter Title"
          value={book.title}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          className="input-box"
          type="text"
          name="author"
          placeholder="Enter Author"
          value={book.author}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          className="input-box"
          type="text"
          name="genre"
          placeholder="Enter Genre"
          value={book.genre}
          onChange={handleChange}
        />
        <br />
        <br />
        <button type="submit">Add Book</button>
      </form>
      <br />
      <Link to="/list">
        <button>GO TO LIST</button>
      </Link>
    </div>
  );
}

export default BookForm;
