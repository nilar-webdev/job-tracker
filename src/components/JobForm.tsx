import { useEffect, useState } from "react";
import type { Job, JobStatus } from "../types/job";

interface Props {
  onAdd: (job: Job) => void;
  editingJob: Job | null;
  onUpdate: (job: Job) => void;
  onCancelEdit: () => void;
}

function JobForm({ onAdd, editingJob, onUpdate, onCancelEdit }: Props) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<JobStatus>("Applied");
  const [appliedDate, setAppliedDate] = useState("");
  const [notes, setNotes] = useState("");

  // when editingJob changes, fill the form with its data
  useEffect(() => {
    if (editingJob) {
      setCompany(editingJob.company);
      setRole(editingJob.role);
      setStatus(editingJob.status);
      setAppliedDate(editingJob.appliedDate);
      setNotes(editingJob.notes || "");
    }
  }, [editingJob]);

  const resetForm = () => {
    setCompany("");
    setRole("");
    setStatus("Applied");
    setAppliedDate("");
    setNotes("");
  };

  const handleSubmit = () => {
    if (!company || !role || !appliedDate) {
      alert("Please fill in Company, Role, and Date!");
      return;
    }

    if (editingJob) {
      //update existing job
      onUpdate({ ...editingJob, company, role, status, appliedDate, notes });
    } else {
      // create new job
      const newJob: Job = {
        id: Date.now().toString(),
        company,
        role,
        status,
        appliedDate,
        notes,
      };
      onAdd(newJob);
    }
    resetForm();
  };

  return (
    <div style={formStyle}>
      <h2>{editingJob ? " Edit Application" : "Add New Application"}</h2>

      <input
        placeholder="Company name *"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        style={inputStyle}
      />

      <input
        placeholder="Role / Position *"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={inputStyle}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as JobStatus)}
        style={inputStyle}
      >
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      <input
        type="date"
        value={appliedDate}
        onChange={(e) => setAppliedDate(e.target.value)}
        style={inputStyle}
      />

      <textarea
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        style={{ ...inputStyle, height: "80px" }}
      />

      <button onClick={handleSubmit} style={buttonStyle}>
        {editingJob ? "Save Changes" : "+ Add Job"}
      </button>
      {editingJob && (
        <button onClick={onCancelEdit} style={cancelBtn}>
          Cancel
        </button>
      )}
    </div>
  );
}

const formStyle: React.CSSProperties = {
  background: "white",
  padding: "1.5rem",
  borderRadius: "8px",
  marginBottom: "1.5rem",
  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
};

const inputStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  padding: "0.5rem",
  marginBottom: "0.75rem",
  border: "1px solid #ddd",
  borderRadius: "4px",
  fontSize: "1rem",
};

const buttonStyle: React.CSSProperties = {
  background: "#4f46e5",
  color: "white",
  border: "none",
  padding: "0.6rem 1.5rem",
  borderRadius: "4px",
  fontSize: "1rem",
  cursor: "pointer",
};

const cancelBtn: React.CSSProperties = {
  background: "white",
  color: "#666",
  border: "1px solid #ddd",
  padding: "0.6rem 1.5rem",
  borderRadius: "4px",
  fontSize: "1rem",
  cursor: "pointer",
};
export default JobForm;
