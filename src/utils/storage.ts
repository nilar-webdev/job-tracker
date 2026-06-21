import type { Job } from "../types/job";

const STORAGE_KEY = "job_tracker-jobs";

const API_URL = "http://127.0.0.1:8000";

//Get all jobs from backend
export async function loadJobs(): Promise<Job[]> {
  const response = await fetch(`${API_URL}/jobs`);
  const data = await response.json();

  // Backend uses "applied_date", frontend uses "appliedDate" — convert it
  return data.map((job: any) => ({
    id: job.id,
    company: job.company,
    role: job.role,
    status: job.status,
    appliedDate: job.applied_date,
    notes: job.notes,
  }));
}

// Create a new job
export async function createJob(job: Job): Promise<void> {
  await fetch(`${API_URL}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      company: job.company,
      role: job.role,
      status: job.status,
      applied_date: job.appliedDate,
      notes: job.notes,
    }),
  });
}

// Update an existing job
export async function updateJobApi(job: Job): Promise<void> {
  await fetch(`${API_URL}/jobs/${job.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      company: job.company,
      role: job.role,
      status: job.status,
      applied_date: job.appliedDate,
      notes: job.notes,
    }),
  });
}

// Delete a job
export async function deleteJobApi(id: string): Promise<void> {
  await fetch(`${API_URL}/jobs/${id}`, {
    method: "DELETE",
  });
}

// // Save jobs to localStorage
// export function saveJobs(jobs: Job[]) {
//   localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
// }

// // Load jobs from localStorage
// export function loadJobs(): Job[] {
//   const saved = localStorage.getItem(STORAGE_KEY);
//   if (!saved) return [];
//   return JSON.parse(saved);
// }
