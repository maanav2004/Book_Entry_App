import React, { useState, useEffect } from "react";
import axios from "axios";
import "./BookList.css";
import { Link } from "react-router-dom";

function BookList() {
  const [books, setBooks] = useState([]);
  const [editBookId, setEditBookId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    author: "",
    genre: "",
  });

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = () => {
    axios
      .get("http://localhost:5000/books")
      .then((res) => {
        setBooks(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:5000/books/${id}`)
      .then(() => {
        getBooks();
      })
      .catch((err) => {
        console.log("Error deleting", err);
      });
  };

  const handleEdit = (book) => {
    setEditBookId(book._id);
    setEditForm({
      title: book.title,
      author: book.author,
      genre: book.genre,
    });
  };

  const handleSave = (id) => {
    axios
      .put(`http://localhost:5000/books/${id}`, editForm)
      .then(() => {
        setEditBookId(null);
        getBooks();
      })
      .catch((err) => {
        console.log("Error updating", err);
      });
  };

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  return (
    <div className="list-div">
      <h2 className="list-heading">Book List</h2>

      {books.map((book) => (
        <div className="content-list" key={book._id}>
          {editBookId === book._id ? (
            <div className="list-content">
              <input
                type="text"
                name="title"
                value={editForm.title}
                onChange={handleChange}
              />
              <input
                type="text"
                name="author"
                value={editForm.author}
                onChange={handleChange}
              />
              <input
                type="text"
                name="genre"
                value={editForm.genre}
                onChange={handleChange}
              />
              <button onClick={() => handleSave(book._id)}>Save</button>
            </div>
          ) : (
            <div>
              <h2>{book.title}</h2> Author: {book.author} <br /> Genre:{" "}
              {book.genre}
              <br />
              <button className="list-btn" onClick={() => handleEdit(book)}>
                Edit
              </button>
              <button
                className="list-btn"
                onClick={() => handleDelete(book._id)}
              >
                Delete
              </button>
              <br />
              <br />
              <Link to="/">
                <button className="list-btn">ADD NEW BOOK</button>
              </Link>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default BookList;
