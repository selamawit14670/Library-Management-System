const API_URL = "http://localhost:5000/api";

// ==========================================
// BOOKS
// ==========================================

export const getBooks = async () => {
  const response = await fetch(`${API_URL}/books`);

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  return response.json();
};

export const getBook = async (id) => {
  const response = await fetch(`${API_URL}/books/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch book");
  }

  return response.json();
};

export const addBook = async (book) => {
  const response = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add book");
  }

  return data;
};

export const updateBook = async (id, book) => {
  const response = await fetch(`${API_URL}/books/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update book");
  }

  return data;
};

export const deleteBook = async (id) => {
  const response = await fetch(`${API_URL}/books/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete book");
  }

  return data;
};


// ==========================================
// MEMBERS
// ==========================================

export const getMembers = async () => {
  const response = await fetch(`${API_URL}/members`);

  if (!response.ok) {
    throw new Error("Failed to fetch members");
  }

  return response.json();
};

export const getMember = async (id) => {
  const response = await fetch(`${API_URL}/members/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch member");
  }

  return response.json();
};

export const addMember = async (member) => {
  const response = await fetch(`${API_URL}/members`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(member),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add member");
  }

  return data;
};

export const updateMember = async (id, member) => {
  const response = await fetch(`${API_URL}/members/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(member),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update member");
  }

  return data;
};

export const deleteMember = async (id) => {
  const response = await fetch(`${API_URL}/members/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete member");
  }

  return data;
};


// ==========================================
// BORROWINGS
// ==========================================

export const getBorrowings = async () => {
  const response = await fetch(`${API_URL}/borrowings`);

  if (!response.ok) {
    throw new Error("Failed to fetch borrowings");
  }

  return response.json();
};

export const getBorrowing = async (id) => {
  const response = await fetch(`${API_URL}/borrowings/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch borrowing");
  }

  return response.json();
};

export const borrowBook = async (memberId, bookId) => {
  const response = await fetch(`${API_URL}/borrowings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      memberId,
      bookId,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to borrow book");
  }

  return data;
};

export const returnBook = async (id) => {
  const response = await fetch(
    `${API_URL}/borrowings/${id}/return`,
    {
      method: "PUT",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to return book");
  }

  return data;
};

export const getOverdueBorrowings = async () => {
  const response = await fetch(`${API_URL}/borrowings/overdue`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch overdue borrowings");
  }

  return data;
};