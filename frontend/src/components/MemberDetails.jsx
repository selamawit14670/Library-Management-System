const MemberDetails = ({
  member,
  onClose
}) => {
  if (!member) return null;

  return (
    <div className="modal-overlay">

      <div className="member-details">

        <div className="form-header">

          <div>
            <h2>Member Details</h2>
            <p>Complete member information.</p>
          </div>

          <button
            className="close-button"
            onClick={onClose}
          >
            ×
          </button>

        </div>

        <div className="details-profile">

          <div className="profile-avatar">
            {member.fullName.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{member.fullName}</h3>

            <p>
              Student ID: {member.studentId}
            </p>
          </div>

        </div>

        <div className="details-grid">

          <div>
            <span>Phone</span>
            <strong>{member.phone}</strong>
          </div>

          <div>
            <span>Email</span>
            <strong>{member.email}</strong>
          </div>

          <div>
            <span>Department</span>
            <strong>{member.department}</strong>
          </div>

          <div>
            <span>Registration Date</span>
            <strong>
              {member.registrationDate}
            </strong>
          </div>

          <div>
            <span>Status</span>

            <strong
              className={`member-status ${member.status.toLowerCase()}`}
            >
              {member.status}
            </strong>
          </div>

          <div>
            <span>Books Borrowed</span>

            <strong>
              {member.booksBorrowed}
            </strong>
          </div>

        </div>

        <button
          className="cancel-button details-close"
          onClick={onClose}
        >
          Close
        </button>

      </div>

    </div>
  );
};

export default MemberDetails;