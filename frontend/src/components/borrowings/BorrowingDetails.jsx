function BorrowingDetails({
  borrowing,
  onClose,
}) {
  if (!borrowing) {
    return null;
  }

  const bookTitle =
    borrowing.book?.title ||
    borrowing.bookTitle ||
    `Book #${borrowing.bookId}`;

  const memberName =
    borrowing.member?.fullName ||
    borrowing.memberName ||
    `Member #${borrowing.memberId}`;

  return (
    <div className="details-card">

      <div className="details-header">

        <h2>
          Borrowing Details
        </h2>

        <button
          onClick={onClose}
          className="close-button"
        >
          ×
        </button>

      </div>


      <div className="details-content">

        <div className="detail-row">
          <strong>
            Borrowing ID
          </strong>

          <span>
            {borrowing.id ||
              borrowing.borrowingId}
          </span>
        </div>


        <div className="detail-row">
          <strong>
            Member
          </strong>

          <span>
            {memberName}
          </span>
        </div>


        <div className="detail-row">
          <strong>
            Book
          </strong>

          <span>
            {bookTitle}
          </span>
        </div>


        <div className="detail-row">
          <strong>
            Borrow Date
          </strong>

          <span>
            {borrowing.borrowDate ||
              borrowing.borrow_date ||
              "-"}
          </span>
        </div>


        <div className="detail-row">
          <strong>
            Due Date
          </strong>

          <span>
            {borrowing.dueDate ||
              borrowing.due_date ||
              "-"}
          </span>
        </div>


        <div className="detail-row">
          <strong>
            Return Date
          </strong>

          <span>
            {borrowing.returnDate ||
              borrowing.return_date ||
              "-"}
          </span>
        </div>


        <div className="detail-row">
          <strong>
            Status
          </strong>

          <span>
            {borrowing.status ||
              "Borrowed"}
          </span>
        </div>

      </div>

    </div>
  );
}

export default BorrowingDetails;