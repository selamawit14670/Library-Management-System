function OverdueList({ borrowings }) {
  const overdue = borrowings.filter(
    (borrowing) => {
      const status = (
        borrowing.status || ""
      ).toLowerCase();

      if (status === "overdue") {
        return true;
      }

      const dueDate =
        borrowing.dueDate ||
        borrowing.due_date;

      if (!dueDate) {
        return false;
      }

      if (
        status === "returned"
      ) {
        return false;
      }

      return (
        new Date(dueDate) <
        new Date()
      );
    }
  );

  if (overdue.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Overdue Books 🎉</h3>

        <p>
          All borrowed books are currently
          within their due dates.
        </p>
      </div>
    );
  }

  return (
    <div className="overdue-list">

      <h2>
        ⚠️ Overdue Books
      </h2>

      {overdue.map((borrowing) => (

        <div
          className="overdue-item"
          key={
            borrowing.id ||
            borrowing.borrowingId
          }
        >

          <div>

            <strong>
              {borrowing.book?.title ||
                borrowing.bookTitle ||
                `Book #${borrowing.bookId}`}
            </strong>

            <p>
              Member:{" "}
              {borrowing.member?.fullName ||
                borrowing.memberName ||
                `Member #${borrowing.memberId}`}
            </p>

          </div>

          <div>

            <span className="status-overdue">
              Overdue
            </span>

            <p>
              Due:{" "}
              {borrowing.dueDate ||
                borrowing.due_date ||
                "-"}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}

export default OverdueList;