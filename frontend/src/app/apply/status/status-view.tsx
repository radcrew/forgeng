"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Clock, Mail, PartyPopper, type LucideIcon } from "lucide-react";

import { Button } from "@components/ui/button";
import { Skeleton } from "@components/ui/skeleton";
import { useCurrentUser } from "@contexts";
import { getMyApplication, ApplicationStatusBadge } from "@features/applications";
import { AuthCard, AuthShell, authButton } from "@features/auth";
import { useAsyncResource } from "@hooks/use-async-resource";
import type { ApplicationStatus } from "@types";

const STATUS_COPY: Record<
  ApplicationStatus,
  { title: string; body: string; icon: LucideIcon; tone: "brand" | "success" }
> = {
  pending: {
    icon: Clock,
    tone: "brand",
    title: "Application received",
    body: "Thanks for applying! Your application is in the queue. We review every application personally and aim to get back to you within a week.",
  },
  accepted: {
    icon: PartyPopper,
    tone: "success",
    title: "You're in!",
    body: "Congratulations, you've been accepted. Open your student portal to get started.",
  },
  rejected: {
    icon: Mail,
    tone: "brand",
    title: "Application decision",
    body: "Thank you for your interest in Forgeng. We're unable to offer you a place this time, but we'd welcome a future application.",
  },
};

export const ApplicationStatusView = () => {
  const router = useRouter();
  const { refreshUser } = useCurrentUser();
  const { data, isLoading } = useAsyncResource(() => getMyApplication(), []);

  const goToPortal = async () => {
    // Acceptance promotes the account to `student` server-side; sync the local
    // session so the student route guard lets them through.
    await refreshUser();
    router.push("/student");
  };

  useEffect(() => {
    // No application on record — send them to the apply form.
    if (!isLoading && data === null) router.replace("/apply");
  }, [isLoading, data, router]);

  if (isLoading || data == null) {
    return (
      <AuthShell>
        <AuthCard>
          <div className="space-y-4 px-6 pt-8 sm:px-9 sm:pt-10">
            <Skeleton className="mx-auto h-14 w-14 rounded-full" />
            <Skeleton className="mx-auto h-8 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="mx-auto h-4 w-4/5" />
          </div>
        </AuthCard>
      </AuthShell>
    );
  }

  const copy = STATUS_COPY[data.status];
  const submitted = new Date(data.createdAt).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <AuthShell>
      <AuthCard centered>
        <AuthCard.Header
          icon={copy.icon}
          tone={copy.tone}
          title={copy.title}
          description={copy.body}
        />
        <AuthCard.Content>
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white/70 px-4 py-3 text-left">
            <p className="text-sm text-graphite">Submitted on {submitted}</p>
            <ApplicationStatusBadge status={data.status} />
          </div>
          {data.status === "accepted" ? (
            <Button className={authButton.primary} onClick={goToPortal}>
              Go to your portal
            </Button>
          ) : (
            <Button asChild variant="outline" className={authButton.outline}>
              <Link href="/">Back to home</Link>
            </Button>
          )}
        </AuthCard.Content>
      </AuthCard>
    </AuthShell>
  );
};
