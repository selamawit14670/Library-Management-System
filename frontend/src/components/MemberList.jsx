import MemberCard from "./MemberCard";

const MemberList = ({
  members,
  onView,
  onEdit,
  onDelete
}) => {
  if (members.length === 0) {
    return (
      <div className="empty-state">
        <h3>No members found</h3>
        <p>
          Try changing your search or register a new member.
        </p>
      </div>
    );
  }

  return (
    <div className="member-grid">
      {members.map((member) => (
        <MemberCard
          key={member.id}
          member={member}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default MemberList;