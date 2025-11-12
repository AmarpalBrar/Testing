import React from "react"
export function Booksview({ book }) {
  if (!book) return <p>No book selected</p>;

  return (
    <div className="books flex">
      <img
        src={book.coverImg}
        alt={book.name}
      />
      <div className="book-details">
        <ol>
        <li> <p>Title: {book.name}</p></li>
        <li>  <p>Author: {book.author}</p></li>
        <li> <p>Rating: ⭐ {book.rating}</p></li>
        </ol>
      </div>
    </div>
  );
}
