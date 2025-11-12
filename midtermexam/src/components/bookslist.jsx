import React from "react";
export function Bookslist({ books, onBookClick }) {
  return (
    <div className="bookslist-container">
         <ul>
      {books.map((book) => (
     
      <li
      key={book.id}
      className="custom_list flex"
      onClick={() => onBookClick(book)}
      >
      <img src={book.coverImg} alt={book.name} style={{ width: "50px" }} />
      <div>{book.name}</div>
      </li>
        
      ))}
       </ul>
    </div>
  );
}
