function BorrowingCard({
  borrowing,
  onReturn,
  onDetails,
}) {
  const getStatusClass = () => {
    const status = (
      borrowing.status || ""
    ).toLowerCase();

    if (status === "returned") {
      return "status-returned";
    }

    if (status === "overdue") {
      return "status-overdue";
    }

    return "status-borrowed";
  };

  return (
    <div className="borrowing-card">

      <div className="borrowing-card-header">
        <h3>
          {borrowing.book?.title ||
            borrowing.bookTitle ||
            `Book #${borrowing.bookId}`}
        </h3>

        <span className={getStatusClass()}>
          {borrowing.status || "Borrowed"}
        </span>
      </div>


      <div className="borrowing-info">

        <p>
          <strong>Member:</strong>{" "}
          {borrowing.member?.fullName ||
            borrowing.memberName ||
            `Member #${borrowing.memberId}`}
        </p>

        <p>
          <strong>Borrow Date:</strong>{" "}
          {borrowing.borrowDate ||
            borrowing.borrow_date ||
            "-"}
        </p>

        <p>
          <strong>Due Date:</strong>{" "}
          {borrowing.dueDate ||
            borrowing.due_date ||
            "-"}
        </p>

        <p>
          <strong>Return Date:</strong>{" "}
          {borrowing.returnDate ||
            borrowing.return_date ||
            "-"}
        </p>

      </div>


      <div className="borrowing-actions">

        {onDetails && (
          <button
            onClick={() => onDetails(borrowing)}
            className="secondary-button"
          >
            Details
          </button>
        )}

        {(
          borrowing.status || ""
        ).toLowerCase() !== "returned" && (
          <button
            onClick={() => onReturn(borrowing)}
            className="return-button"
          >
            Return Book
          </button>
        )}

      </div>

    </div>
  );
}

export default BorrowingCard;