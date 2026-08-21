import { useState } from "react";
import { createBook } from "../services/bookApi";

const BookForm = ({ onBookAdded, onClose }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    publisher: "",
    quantity: "",
    availableQuantity: "",
    shelf: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      !formData.title ||
      !formData.author ||
      !formData.category ||
      !formData.isbn ||
      !formData.publisher ||
      !formData.quantity ||
      !formData.availableQuantity ||
      !formData.shelf
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (
      Number(formData.availableQuantity) >
      Number(formData.quantity)
    ) {
      setError(
        "Available quantity cannot be greater than total quantity."
      );
      return;
    }

    try {
      setLoading(true);

      const newBook = {
        ...formData,
        quantity: Number(formData.quantity),
        availableQuantity: Number(formData.availableQuantity)
      };

      await createBook(newBook);

      // Tell BooksPage that the book was successfully added
      onBookAdded();

      // Close the form
      onClose();
    } catch (err) {
      setError(err.message || "Failed to add book.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="book-form">
        <div className="form-header">
          <div>
            <h2>Add New Book</h2>
            <p>Enter the information for the new book.</p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">

            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter book title"
              />
            </div>

            <div className="form-group">
              <label>Author</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                placeholder="Enter author name"
              />
            </div>

            <div className="form-group">
  <label>Category</label>

  <select
    name="category"
    value={formData.category}
    onChange={handleChange}
  >
    <option value="">Select a category</option>
    <option value="Programming">Programming</option>
    <option value="Fiction">Fiction</option>
    <option value="History">History</option>
    <option value="Children">Children</option>
    <option value="Non-fiction">Non-fiction</option>
  </select>
</div>

            <div className="form-group">
              <label>ISBN</label>
              <input
                type="text"
                name="isbn"
                value={formData.isbn}
                onChange={handleChange}
                placeholder="Enter ISBN"
              />
            </div>

            <div className="form-group">
              <label>Publisher</label>
              <input
                type="text"
                name="publisher"
                value={formData.publisher}
                onChange={handleChange}
                placeholder="Enter publisher"
              />
            </div>

            <div className="form-group">
              <label>Shelf</label>
              <input
                type="text"
                name="shelf"
                value={formData.shelf}
                onChange={handleChange}
                placeholder="e.g. A-12"
              />
            </div>

            <div className="form-group">
              <label>Total Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="0"
                placeholder="0"
              />
            </div>

            <div className="form-group">
              <label>Available Quantity</label>
              <input
                type="number"
                name="availableQuantity"
                value={formData.availableQuantity}
                onChange={handleChange}
                min="0"
                placeholder="0"
              />
            </div>

          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;