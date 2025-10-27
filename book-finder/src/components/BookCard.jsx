import React from "react";

const BookCard = ({ book }) => {
  const coverId = book.cover_i;
  const imageUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Cover";

  return (
    <div className="bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition hover:scale-105">
      <img
        src={imageUrl}
        alt={book.title}
        className="w-full h-60 object-cover rounded-md mb-3"
      />
      <h2 className="font-semibold text-lg text-blue-300">{book.title}</h2>
      <p className="text-sm text-gray-400">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <p className="text-xs text-gray-500 mt-1">
        First Published: {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
};

export default BookCard;
