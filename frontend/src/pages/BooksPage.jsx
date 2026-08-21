import { useEffect, useState } from "react";

import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import BookForm from "../components/BookForm";

import {
  getBooks,
  searchBooks,
  getBooksByCategory,
  deleteBook
} from "../services/bookApi";

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const categories = [
    ...new Set(books.map((book) => book.category))
  ];

  const loadBooks = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getBooks();

      setBooks(result.data);
    } catch (err) {
      setError("Unable to load books.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleSearch = async (value) => {
    setSearch(value);

    if (!value.trim()) {
      loadBooks();
      return;
    }

    try {
      const result = await searchBooks(value);

      setBooks(result.data);
    } catch (err) {
      setError("Search failed.");
    }
  };

  const handleCategoryChange = async (value) => {
    setCategory(value);

    if (!value) {
      loadBooks();
      return;
    }

    try {
      const result = await getBooksByCategory(value);

      setBooks(result.data);
    } catch (err) {
      setError("Category filtering failed.");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmed) return;

    try {
      await deleteBook(id);

      loadBooks();
    } catch (err) {
      setError("Failed to delete book.");
    }
  };

  const handleEdit = (book) => {
    console.log("Edit book:", book);
  };

  return (
    <div className="books-page">
      <header className="page-header">
        <div>
          <h1>Library Books</h1>
          <p>Manage all books in the library.</p>
        </div>

<button
  className="add-button"
  onClick={() => setShowForm(true)}
>
  + Add Book
</button>
      </header>

      <div className="filters">
        <SearchBar
          value={search}
          onChange={handleSearch}
        />

        <CategoryFilter
          categories={categories}
          value={category}
          onChange={handleCategoryChange}
        />
      </div>

      {loading && (
        <div className="loading">
          Loading books...
        </div>
      )}

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {!loading && !error && (
        <BookList
          books={books}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {showForm && (
  <BookForm
    onBookAdded={loadBooks}
    onClose={() => setShowForm(false)}
  />
)}

    </div>
  );
};

export default BooksPage;