import React from "react";

const SearchBar = ({ onSearch, searchTerm, setSearchTerm }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center mb-6">
      <input
        type="text"
        placeholder="Search book title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-2/3 p-2 rounded-l-md bg-gray-800 border border-gray-700 focus:outline-none text-gray-100 placeholder-gray-400"
      />
      <button
        type="submit"
        className="bg-blue-600 px-4 py-2 rounded-r-md text-white font-semibold hover:bg-blue-700 transition"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
