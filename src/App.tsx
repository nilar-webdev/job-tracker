import { useEffect, useState } from "react";
import type { JobStatus, Job } from "./types/job";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import {
  loadJobs,
  createJob,
  updateJobApi,
  deleteJobApi,
} from "./utils/storage";
import FilterBar from "./components/FilterBar";

function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filter, setFilter] = useState<JobStatus | "All">("All");
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  /**
 * 
 * Load jobs when app starts (useEffect)
   Save jobs whenever they change (useEffect)
 */
  // Load jobs once when app starts
  useEffect(() => {
    refreshJobs();
  }, []);

  const refreshJobs = async () => {
    const data = await loadJobs();
    setJobs(data);
  };

  const handleAdd = async (newJob: Job) => {
    // setJobs([...jobs, newJob]);
    await createJob(newJob);
    await refreshJobs();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this application?")) {
      await deleteJobApi(id);
      await refreshJobs();
    }
  };
  const handleEdit = (job: Job) => {
    setEditingJob(job);
  };

  const handleUpdate = async (updatedJob: Job) => {
    await updateJobApi(updatedJob);
    setEditingJob(null);
    await refreshJobs();
  };

  const handleCancelEdit = () => {
    setEditingJob(null);
  };

  const handleExport = () => {
    window.open("http://127.0.0.1:8000/jobs/export", "_blank");
  };
  // filter logic
  const filteredJobs =
    filter === null
      ? []
      : filter === "All"
      ? jobs
      : jobs.filter((job) => job.status === filter);
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🗂️ Job Tracker</h1>
      <p style={{ marginBottom: "1rem", color: "#666" }}>
        Total applications: {jobs.length}
      </p>
      <button onClick={handleExport} style={exportBtnStyle}>
        Export
      </button>
      <JobForm
        onAdd={handleAdd}
        editingJob={editingJob}
        onUpdate={handleUpdate}
        onCancelEdit={handleCancelEdit}
      />
      <FilterBar current={filter} onChange={setFilter} />
      {filter !== null && (
        <JobList
          jobs={filteredJobs}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
}

const exportBtnStyle: React.CSSProperties = {
  background: "#10b981",
  color: "white",
  border: "none",
  padding: "0.5rem 1.2rem",
  borderRadius: "6px",
  cursor: "pointer",
  marginBottom: "1.5rem",
};
export default App;
