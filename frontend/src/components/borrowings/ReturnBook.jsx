import { useState } from "react";
import { returnBook } from "../../services/api";

function ReturnBook({
  borrowing,
  onReturned,
  onCancel,
}) {
  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleReturn = async () => {
    const id =
      borrowing.id ||
      borrowing.borrowingId;

    if (!id) {
      setError(
        "Borrowing ID is missing."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      await returnBook(id);

      alert(
        "Book returned successfully!"
      );

      if (onReturned) {
        onReturned();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="return-confirmation">

      <h2>
        Return Book
      </h2>

      <p>
        Are you sure you want to mark this
        book as returned?
      </p>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="return-actions">

        <button
          onClick={onCancel}
          className="secondary-button"
          disabled={loading}
        >
          Cancel
        </button>

        <button
          onClick={handleReturn}
          className="return-button"
          disabled={loading}
        >
          {loading
            ? "Returning..."
            : "Confirm Return"}
        </button>

      </div>

    </div>
  );
}

export default ReturnBook;