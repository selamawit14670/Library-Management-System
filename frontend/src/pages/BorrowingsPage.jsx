import { useEffect, useState } from "react";

import {
  getBorrowings,
} from "../services/api";

import BorrowBookForm from "../components/borrowings/BorrowBookForm";
import BorrowingList from "../components/borrowings/BorrowingList";
import BorrowingDetails from "../components/borrowings/BorrowingDetails";
import ReturnBook from "../components/borrowings/ReturnBook";
import OverdueList from "../components/borrowings/OverdueList";

function BorrowingsPage() {

  const [borrowings, setBorrowings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [showBorrowForm, setShowBorrowForm] =
    useState(false);

  const [selectedBorrowing, setSelectedBorrowing] =
    useState(null);

  const [showDetails, setShowDetails] =
    useState(false);

  const [showReturn, setShowReturn] =
    useState(false);


  // =====================================
  // LOAD BORROWINGS
  // =====================================

  const loadBorrowings = async () => {

    try {

      setLoading(true);
      setError("");

      const data =
        await getBorrowings();

      setBorrowings(
        Array.isArray(data)
          ? data
          : data.data || []
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };


  // =====================================
  // LOAD WHEN PAGE OPENS
  // =====================================

  useEffect(() => {
    loadBorrowings();
  }, []);


  // =====================================
  // AFTER BORROWING
  // =====================================

  const handleBorrowed = () => {

    setShowBorrowForm(false);

    loadBorrowings();

  };


  // =====================================
  // SHOW DETAILS
  // =====================================

  const handleDetails = (borrowing) => {

    setSelectedBorrowing(
      borrowing
    );

    setShowDetails(true);

  };


  // =====================================
  // SHOW RETURN CONFIRMATION
  // =====================================

  const handleReturn = (borrowing) => {

    setSelectedBorrowing(
      borrowing
    );

    setShowReturn(true);

  };


  // =====================================
  // AFTER RETURN
  // =====================================

  const handleReturned = () => {

    setShowReturn(false);

    setSelectedBorrowing(null);

    loadBorrowings();

  };


  // =====================================
  // LOADING
  // =====================================

  if (loading) {

    return (
      <div className="page">

        <h1>
          Borrowings
        </h1>

        <p>
          Loading borrowings...
        </p>

      </div>
    );
  }


  return (

    <div className="page">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>
            📚 Borrowings
          </h1>

          <p>
            Manage book borrowing and
            returning.
          </p>

        </div>


        <button
          className="primary-button"
          onClick={() =>
            setShowBorrowForm(true)
          }
        >
          + Borrow Book
        </button>

      </div>


      {/* ERROR */}

      {error && (

        <div className="error-message">

          {error}

        </div>

      )}


      {/* STATISTICS */}

      <div className="borrowing-stats">

        <div className="stat-card">

          <h3>
            Total
          </h3>

          <p>
            {borrowings.length}
          </p>

        </div>


        <div className="stat-card">

          <h3>
            Active
          </h3>

          <p>
            {
              borrowings.filter(
                (borrowing) =>
                  (
                    borrowing.status || ""
                  ).toLowerCase() ===
                  "borrowed"
              ).length
            }
          </p>

        </div>


        <div className="stat-card">

          <h3>
            Returned
          </h3>

          <p>
            {
              borrowings.filter(
                (borrowing) =>
                  (
                    borrowing.status || ""
                  ).toLowerCase() ===
                  "returned"
              ).length
            }
          </p>

        </div>


        <div className="stat-card">

          <h3>
            Overdue
          </h3>

          <p>
            {
              borrowings.filter(
                (borrowing) => {

                  const status =
                    (
                      borrowing.status ||
                      ""
                    ).toLowerCase();

                  if (
                    status ===
                    "overdue"
                  ) {
                    return true;
                  }

                  if (
                    status ===
                    "returned"
                  ) {
                    return false;
                  }

                  const dueDate =
                    borrowing.dueDate ||
                    borrowing.due_date;

                  if (!dueDate) {
                    return false;
                  }

                  return (
                    new Date(dueDate) <
                    new Date()
                  );
                }
              ).length
            }
          </p>

        </div>

      </div>


      {/* ACTIVE BORROWINGS */}

      <section className="section">

        <h2>
          Active Borrowings
        </h2>

        <BorrowingList
          borrowings={
            borrowings.filter(
              (borrowing) =>
                (
                  borrowing.status ||
                  ""
                ).toLowerCase() !==
                "returned"
            )
          }
          onReturn={
            handleReturn
          }
          onDetails={
            handleDetails
          }
        />

      </section>


      {/* BORROWING HISTORY */}

      <section className="section">

        <h2>
          Borrowing History
        </h2>

        <BorrowingList
          borrowings={
            borrowings.filter(
              (borrowing) =>
                (
                  borrowing.status ||
                  ""
                ).toLowerCase() ===
                "returned"
            )
          }
          onDetails={
            handleDetails
          }
        />

      </section>


      {/* OVERDUE */}

      <section className="section">

        <OverdueList
          borrowings={
            borrowings
          }
        />

      </section>


      {/* BORROW FORM */}

      {showBorrowForm && (

        <div className="modal-overlay">

          <div className="modal">

            <BorrowBookForm
              onBorrowed={
                handleBorrowed
              }
              onClose={() =>
                setShowBorrowForm(
                  false
                )
              }
            />

          </div>

        </div>

      )}


      {/* DETAILS */}

      {showDetails && (

        <div className="modal-overlay">

          <div className="modal">

            <BorrowingDetails
              borrowing={
                selectedBorrowing
              }
              onClose={() => {

                setShowDetails(
                  false
                );

                setSelectedBorrowing(
                  null
                );

              }}
            />

          </div>

        </div>

      )}


      {/* RETURN */}

      {showReturn && (

        <div className="modal-overlay">

          <div className="modal">

            <ReturnBook
              borrowing={
                selectedBorrowing
              }
              onReturned={
                handleReturned
              }
              onCancel={() => {

                setShowReturn(
                  false
                );

                setSelectedBorrowing(
                  null
                );

              }}
            />

          </div>

        </div>

      )}

    </div>
  );
}

export default BorrowingsPage;