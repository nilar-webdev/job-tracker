import type { Job } from "../types/job";

interface Props {
  job: Job;
  onDelete: (id: string) => void;
  onEdit: (job: Job) => void;
}

function JobCard({ job, onDelete, onEdit }: Props) {
  return (
    <div style={cardStyle}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>{job.company}</h3>
        <span style={badgeStyle(job.status)}>{job.status}</span>
      </div>
      <p>{job.role}</p>
      <p style={{ fontSize: "0.85rem", color: "#888" }}>
        Applied: {job.appliedDate}
      </p>
      {job.notes && <p style={{ fontSize: "0.85rem" }}>📝 {job.notes}</p>}

      <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem" }}>
        <button onClick={() => onEdit(job)} style={editBtn}>
          ✏️ Edit
        </button>
        <button onClick={() => onDelete(job.id)} style={deleteBtn}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  background: "white",
  padding: "1rem",
  borderRadius: "8px",
  marginBottom: "0.75rem",
  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
};

const editBtn: React.CSSProperties = {
  padding: "0.3rem 0.8rem",
  border: "1px solid #ddd",
  borderRadius: "4px",
  background: "white",
  cursor: "pointer",
};

const deleteBtn: React.CSSProperties = {
  padding: "0.3rem 0.8rem",
  border: "1px solid #ef4444",
  borderRadius: "4px",
  background: "white",
  color: "#ef4444",
  cursor: "pointer",
};

function badgeStyle(status: string): React.CSSProperties {
  const colors: Record<string, string> = {
    Applied: "#3b82f6",
    Interview: "#f59e0b",
    Offer: "#10b981",
    Rejected: "#ef4444",
  };
  return {
    background: colors[status] || "#999",
    color: "white",
    padding: "0.2rem 0.6rem",
    borderRadius: "12px",
    fontSize: "0.75rem",
  };
}

export default JobCard;
