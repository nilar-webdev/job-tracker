import type { JobStatus } from "../types/job";

interface Props {
  current: JobStatus | "All" | null;
  onChange: (status: JobStatus | "All") => void;
}

const options: (JobStatus | "All")[] = [
  "All",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

function FilterBar({ current, onChange }: Props) {
  return (
    <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          style={{
            padding: "0.4rem 1rem",
            borderRadius: "6px",
            border: "1px solid #ddd",
            cursor: "pointer",
            background: current === option ? "#4f46e5" : "white",
            color: current === option ? "white" : "#333",
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
