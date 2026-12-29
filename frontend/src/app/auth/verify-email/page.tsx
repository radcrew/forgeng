"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";

import { Button } from "@components/ui/button";
import { AuthCard, authButton, verifyEmail } from "@features/auth";
import { ApiError } from "@lib/api-client";

type Status = "loading" | "success" | "error";

const VerifyEmailInner = () => {
  const params = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<Status>(token ? "loading" : "error");
  const [errorMessage, setErrorMessage] = useState<string>(
    token ? "" : "Missing verification token.",
  );

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    void (async () => {
      try {
        await verifyEmail(token);
        if (!cancelled) setStatus("success");
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof ApiError
            ? err.message
            : "Verification failed. Please try again.";
        setErrorMessage(message);
        setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const message = {
    loading: {
      icon: Loader2,
      tone: "pending",
      title: "Verifying…",
      description: "Hang tight while we confirm your email.",
    },
    success: {
      icon: CheckCircle2,
      tone: "success",
      title: "Email verified",
      description: "Your account is ready. Sign in to continue.",
    },
    error: {
      icon: XCircle,
      tone: "danger",
      title: "Verification failed",
      description: errorMessage,
    },
  } as const;

  return (
    <AuthCard centered>
      <AuthCard.Header {...message[status]} />
      <AuthCard.Content>
        {status === "success" && (
          <Button asChild className={authButton.primary}>
            <Link href="/sign-in">Sign in</Link>
          </Button>
        )}
        {status === "error" && (
          <div className="space-y-3">
            <Button asChild variant="outline" className={authButton.outline}>
              <Link href="/sign-up/check-email">Resend verification</Link>
            </Button>
            <Button asChild className={authButton.primary}>
              <Link href="/sign-in">Back to sign in</Link>
            </Button>
          </div>
        )}
      </AuthCard.Content>
    </AuthCard>
  );
};

const Page = () => (
  <Suspense fallback={null}>
    <VerifyEmailInner />
  </Suspense>
);

export default Page;
