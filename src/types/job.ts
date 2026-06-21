export type JobStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export interface Job {
  id: string; // unique ID
  company: string; // company name
  role: string; // job title
  status: JobStatus;
  appliedDate: string;
  notes?: string; // optional
}
