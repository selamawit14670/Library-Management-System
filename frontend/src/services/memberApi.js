const API_URL = "http://localhost:5000/api/members";

export const getMembers = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch members");
  }

  return response.json();
};

export const getMemberById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch member");
  }

  return response.json();
};

export const createMember = async (member) => {
  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(member)
  });

  if (!response.ok) {
    const error = await response.json();

    throw new Error(
      error.message || "Failed to create member"
    );
  }

  return response.json();
};

export const updateMember = async (id, member) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(member)
  });

  if (!response.ok) {
    const error = await response.json();

    throw new Error(
      error.message || "Failed to update member"
    );
  }

  return response.json();
};

export const deleteMember = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    const error = await response.json();

    throw new Error(
      error.message || "Failed to delete member"
    );
  }

  return response.json();
};

export const searchMembers = async (query) => {
  const response = await fetch(
    `${API_URL}/search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Failed to search members");
  }

  return response.json();
};