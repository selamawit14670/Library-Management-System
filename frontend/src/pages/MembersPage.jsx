import { useEffect, useState } from "react";

import MemberList from "../components/MemberList";
import MemberForm from "../components/MemberForm";
import MemberDetails from "../components/MemberDetails";

import {
  getMembers,
  searchMembers,
  deleteMember
} from "../services/memberApi";

const MembersPage = () => {
  const [members, setMembers] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [editingMember, setEditingMember] =
    useState(null);

  const [selectedMember, setSelectedMember] =
    useState(null);

  const loadMembers = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getMembers();

      setMembers(result.data);

    } catch (err) {
      setError("Unable to load members.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  const handleSearch = async (value) => {
    setSearch(value);

    if (!value.trim()) {
      loadMembers();
      return;
    }

    try {
      setError("");

      const result =
        await searchMembers(value);

      setMembers(result.data);

    } catch (err) {
      setError("Search failed.");
    }
  };

  const handleAdd = () => {
    setEditingMember(null);
    setShowForm(true);
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setShowForm(true);
  };

  const handleView = (member) => {
    setSelectedMember(member);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this member?"
    );

    if (!confirmed) return;

    try {
      await deleteMember(id);

      loadMembers();

    } catch (err) {
      setError(
        err.message || "Failed to delete member."
      );
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingMember(null);
  };

  return (
    <div className="members-page">

      <header className="page-header">

        <div>
          <h1>Library Members</h1>

          <p>
            Manage all members of the library.
          </p>
        </div>

        <button
          className="add-button"
          onClick={handleAdd}
        >
          + Register Member
        </button>

      </header>

      <div className="member-toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search by name, student ID, email..."
          value={search}
          onChange={(e) =>
            handleSearch(e.target.value)
          }
        />

        <div className="member-count">
          {members.length} Members
        </div>

      </div>

      {loading && (
        <div className="loading">
          Loading members...
        </div>
      )}

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {!loading && !error && (
        <MemberList
          members={members}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {showForm && (
        <MemberForm
          member={editingMember}
          onSaved={loadMembers}
          onClose={handleFormClose}
        />
      )}

      {selectedMember && (
        <MemberDetails
          member={selectedMember}
          onClose={() =>
            setSelectedMember(null)
          }
        />
      )}

    </div>
  );
};

export default MembersPage;