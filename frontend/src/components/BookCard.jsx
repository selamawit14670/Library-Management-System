const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <div className="book-card">
      <div className="book-card-header">
        <span className="book-id">#{book.id}</span>

        <span
          className={`status ${
            book.status === "Available"
              ? "available"
              : "unavailable"
          }`}
        >
          {book.status}
        </span>
      </div>

      <h3>{book.title}</h3>

      <p className="author">
        by {book.author}
      </p>

      <div className="book-info">
        <p>
          <strong>Category:</strong> {book.category}
        </p>

        <p>
          <strong>ISBN:</strong> {book.isbn}
        </p>

        <p>
          <strong>Publisher:</strong> {book.publisher}
        </p>

        <p>
          <strong>Shelf:</strong> {book.shelf}
        </p>

        <p>
          <strong>Available:</strong>{" "}
          {book.availableQuantity} / {book.quantity}
        </p>
      </div>

      <div className="book-actions">
        <button onClick={() => onEdit(book)}>
          Edit
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(book.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;