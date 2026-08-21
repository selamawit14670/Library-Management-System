const MemberCard = ({
  member,
  onView,
  onEdit,
  onDelete
}) => {
  return (
    <div className="member-card">

      <div className="member-card-header">
        <span className="member-id">
          #{member.id}
        </span>

        <span
          className={`member-status ${member.status.toLowerCase()}`}
        >
          {member.status}
        </span>
      </div>

      <h3>{member.fullName}</h3>

      <p className="student-id">
        Student ID: {member.studentId}
      </p>

      <div className="member-info">

        <p>
          <strong>Department:</strong>{" "}
          {member.department}
        </p>

        <p>
          <strong>Phone:</strong>{" "}
          {member.phone}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {member.email}
        </p>

        <p>
          <strong>Registered:</strong>{" "}
          {member.registrationDate}
        </p>

        <p>
          <strong>Books Borrowed:</strong>{" "}
          {member.booksBorrowed}
        </p>

      </div>

      <div className="member-actions">

        <button onClick={() => onView(member)}>
          View
        </button>

        <button onClick={() => onEdit(member)}>
          Edit
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(member.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
};

export default MemberCard;