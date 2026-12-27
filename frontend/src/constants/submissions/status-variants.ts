import type { SubmissionStatus } from "@types";

export const SUBMISSION_STATUS_VARIANT: Record<
  SubmissionStatus,
  "success" | "secondary" | "destructive"
> = {
  submitted: "secondary",
  approved: "success",
  needs_work: "destructive",
};
