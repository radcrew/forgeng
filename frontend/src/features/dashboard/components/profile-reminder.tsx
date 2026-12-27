import Link from "next/link";
import { AlertTriangle } from "lucide-react";

import { Button } from "@components/ui/button";

/**
 * A short note above the dashboard when the profile is incomplete. It sits
 * on top of the dashboard instead of replacing it, so tasks stay visible.
 */
export function ProfileReminder() {
  return (
    <div
      role="status"
      className="flex flex-col gap-3 rounded-2xl border border-forge/20 bg-glow/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="flex items-center gap-2 text-sm text-graphite">
        <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0 text-forge-deep" />
        Your profile is incomplete. Finish it so we can reach you.
      </p>
      <Button asChild size="sm" variant="outline" className="shrink-0">
        <Link href="/student/profile">Complete your profile</Link>
      </Button>
    </div>
  );
}
