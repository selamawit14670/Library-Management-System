import { useState } from "react";

import BooksPage from "./pages/BooksPage";
import MembersPage from "./pages/MembersPage";
import BorrowingsPage from "./pages/BorrowingsPage";

function App() {
  const [activePage, setActivePage] = useState("books");

  return (
    <div>
      <nav className="navbar">

        <div className="navbar-brand">
          📚 Library Management
        </div>

        <div className="navbar-links">

          {/* BOOKS */}
          <button
            className={
              activePage === "books"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() => setActivePage("books")}
          >
            Books
          </button>


          {/* MEMBERS */}
          <button
            className={
              activePage === "members"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() => setActivePage("members")}
          >
            Members
          </button>


          {/* BORROWINGS */}
          <button
            className={
              activePage === "borrowings"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() => setActivePage("borrowings")}
          >
            Borrowings
          </button>

        </div>
      </nav>


      {/* BOOKS PAGE */}
      {activePage === "books" && (
        <BooksPage />
      )}


      {/* MEMBERS PAGE */}
      {activePage === "members" && (
        <MembersPage />
      )}


      {/* BORROWINGS PAGE */}
      {activePage === "borrowings" && (
        <BorrowingsPage />
      )}

    </div>
  );
}

export default App;