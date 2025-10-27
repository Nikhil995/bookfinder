import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";

const App = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchBooks = async (title) => {
    if (!title.trim()) {
      setError("Please enter a book title.");
      return;
    }

    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${title}`);
      if (!res.ok) throw new Error("Network error");
      const data = await res.json();

      if (data.docs.length === 0) {
        setError("No books found. Try another title.");
      } else {
        setBooks(data.docs.slice(0, 20)); // limit results
      }
    } catch (err) {
      setError("Failed to fetch books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4">
      <h1 className="text-4xl font-bold text-center mb-8 text-blue-400">
        📚 Book Finder
      </h1>

      <SearchBar onSearch={fetchBooks} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {loading && <p className="text-center mt-4 text-blue-300">Loading books...</p>}
      {error && <p className="text-center mt-4 text-red-400">{error}</p>}

      <div className="grid gap-6 mt-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {books.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}
      </div>

      <footer className="text-center mt-12 text-gray-500 text-sm">
        Made with ❤️ by Nikhil Agrawal
      </footer>
    </div>
  );
};

export default App;
