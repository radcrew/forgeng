import type { ApplicationStatus } from "@types";

export const APPLICATION_STATUS_VARIANT: Record<
  ApplicationStatus,
  "success" | "secondary" | "destructive"
> = {
  pending: "secondary",
  accepted: "success",
  rejected: "destructive",
};
