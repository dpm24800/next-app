// app/posts/SearchForm.js
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchForm({ initialSearch }) {
  const router = useRouter();
  const [search, setSearch] = useState(initialSearch);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to page 1 with the search query
    router.push(`/posts?search=${encodeURIComponent(search)}&page=1`);
  };

  const handleClear = () => {
    setSearch("");
    router.push("/posts");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search posts by title..."
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
      >
        Search 🔍
      </button>
      {search && (
        <button
          type="button"
          onClick={handleClear}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-bold hover:bg-gray-300 transition"
        >
          Clear
        </button>
      )}
    </form>
  );
}