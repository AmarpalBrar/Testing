import { useState } from "react";
import booksData from "./data.js";

import "./App.css";
import { Booksview } from "./components/booksview.jsx";
import { Bookslist } from "./components/bookslist.jsx";

function App() {
  const [booksList, setBooksList] = useState(booksData);
  const [selectedBook, setSelectedBook] = useState(booksData[0]);

  const [newBook, setNewBook] = useState({
    name: "",
    author: "",
    coAuthor: "",
    coverImg: "",
    rating: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewBook({ ...newBook, [name]: value });
  };

  const handleAddBook = (e) => {
    e.preventDefault();

    const bookToAdd = {
      id: booksList.length,
      name: newBook.name,
      author: newBook.author,
      coAuthor: newBook.coAuthor || "",
      coverImg: newBook.coverImg,
      rating: Number(newBook.rating),
    };

    setBooksList([...booksList, bookToAdd]);
    setNewBook({ name: "", author: "", coAuthor: "", coverImg: "", rating: "" });
  };

  const isDisabled = !newBook.name || !newBook.coverImg;

  return (
    <div className="booksmain-view">
      <div className='books-top flex'>
      
        <Booksview book={selectedBook} />
      </div>
    
      <div className="books-bottom flex">
        <Bookslist books={booksList} onBookClick={setSelectedBook}/>
      </div>

  
      <div className="add-book-form">
        <h2>Add a New Book</h2>
        <form onSubmit={handleAddBook} className="Custom_name">
          <input
            type="text"
            name="name"
            placeholder="Book Title"
            value={newBook.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="author"
            placeholder="Author"
            value={newBook.author}
            onChange={handleChange}        
          />
          <input
            type="text"
            name="coAuthor"
            placeholder="Co-author (optional)"
            value={newBook.coAuthor}
            onChange={handleChange}
          />
          <input
            type="url"
            name="coverImg"
            placeholder="Image URL"
            value={newBook.coverImg}
            onChange={handleChange}  
          />
          <input
            type="number"
            name="rating"
            placeholder="Rating (1–5)"
            value={newBook.rating}
            onChange={handleChange}
          />
          <button type="submit" disabled={isDisabled}>Add</button>
        </form>
      </div>
    </div>
  );
}

export default App;
