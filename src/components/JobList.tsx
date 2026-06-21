import type { Job } from "../types/job";
import JobCard from "./JobCards";

interface Props {
  jobs: Job[];
  onDelete: (id: string) => void;
  onEdit: (job: Job) => void;
}

function JobList({ jobs, onDelete, onEdit }: Props) {
  if (jobs.length === 0) {
    return (
      <p style={{ color: "#888" }}>No applications yet. Add one above! 👆</p>
    );
  }

  return (
    <div>
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}

export default JobList;
