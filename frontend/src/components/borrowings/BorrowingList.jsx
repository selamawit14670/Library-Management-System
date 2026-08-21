import BorrowingCard from "./BorrowingCard";

function BorrowingList({
  borrowings,
  onReturn,
  onDetails,
}) {
  if (!borrowings || borrowings.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Borrowings Found</h3>

        <p>
          There are currently no borrowing records.
        </p>
      </div>
    );
  }

  return (
    <div className="borrowing-list">

      {borrowings.map((borrowing) => (
        <BorrowingCard
          key={
            borrowing.id ||
            borrowing.borrowingId
          }
          borrowing={borrowing}
          onReturn={onReturn}
          onDetails={onDetails}
        />
      ))}

    </div>
  );
}

export default BorrowingList;