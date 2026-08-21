import { useEffect, useState } from "react";
import {
  getBooks,
  getMembers,
  borrowBook,
} from "../../services/api";

function BorrowBookForm({ onBorrowed, onClose }) {
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);

  const [selectedBook, setSelectedBook] = useState("");
  const [selectedMember, setSelectedMember] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [booksData, membersData] = await Promise.all([
        getBooks(),
        getMembers(),
      ]);

      setBooks(
        Array.isArray(booksData)
          ? booksData
          : booksData.data || []
      );

      setMembers(
        Array.isArray(membersData)
          ? membersData
          : membersData.data || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedMember || !selectedBook) {
      setError("Please select a member and a book.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await borrowBook(
        selectedMember,
        selectedBook
      );

      alert("Book borrowed successfully!");

      setSelectedMember("");
      setSelectedBook("");

      if (onBorrowed) {
        onBorrowed();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="borrow-form">
        <p>Loading members and books...</p>
      </div>
    );
  }

  return (
    <div className="borrow-form">

      <div className="form-header">
        <h2>Borrow a Book</h2>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="close-button"
          >
            ×
          </button>
        )}
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        {/* MEMBER */}

        <div className="form-group">
          <label>
            Member
          </label>

          <select
            value={selectedMember}
            onChange={(e) =>
              setSelectedMember(e.target.value)
            }
          >
            <option value="">
              Select a member
            </option>

            {members.map((member) => (
              <option
                key={member.id || member.memberId}
                value={member.id || member.memberId}
              >
                {member.fullName || member.name}
              </option>
            ))}
          </select>
        </div>


        {/* BOOK */}

        <div className="form-group">
          <label>
            Book
          </label>

          <select
            value={selectedBook}
            onChange={(e) =>
              setSelectedBook(e.target.value)
            }
          >
            <option value="">
              Select a book
            </option>

            {books.map((book) => {
              const available =
                book.availableQuantity ??
                book.available_quantity ??
                0;

              return (
                <option
                  key={book.id || book.bookId}
                  value={book.id || book.bookId}
                  disabled={available <= 0}
                >
                  {book.title}{" "}
                  {available <= 0
                    ? "(Unavailable)"
                    : `(Available: ${available})`}
                </option>
              );
            })}
          </select>
        </div>


        {/* BUTTON */}

        <button
          type="submit"
          disabled={submitting}
          className="primary-button"
        >
          {submitting
            ? "Borrowing..."
            : "Borrow Book"}
        </button>

      </form>
    </div>
  );
}

export default BorrowBookForm;