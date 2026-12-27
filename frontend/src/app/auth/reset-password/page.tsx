"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { XCircle } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";

import { Button } from "@components/ui/button";
import { AuthCard, authButton, resetPassword } from "@features/auth";
import { ApiError } from "@lib/api-client";

const schema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(72, "Password is too long.")
      .regex(
        /^(?=.*[A-Za-z])(?=.*\d).+$/,
        "Password must contain a letter and a digit.",
      ),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

const ResetPasswordInner = () => {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const handleSubmit = async (values: FormValues) => {
    if (!token) return;
    try {
      await resetPassword(token, values.password);
      toast.success("Password updated. Sign in with your new password.");
      router.push("/sign-in");
    } catch (err) {
      if (err instanceof ApiError) {
        toast.error(err.message || "Could not reset your password.");
      } else {
        toast.error("Could not reach the API. Is the backend running?");
      }
    }
  };

  if (!token) {
    return (
      <AuthCard centered>
        <AuthCard.Header
          icon={XCircle}
          tone="danger"
          title="Invalid reset link"
          description="This link is missing its token. Request a new one to continue."
        />
        <AuthCard.Content>
          <div className="space-y-3">
            <Button asChild className={authButton.primary}>
              <Link href="/forgot-password">Request a new link</Link>
            </Button>
            <Button asChild variant="outline" className={authButton.outline}>
              <Link href="/sign-in">Back to sign in</Link>
            </Button>
          </div>
        </AuthCard.Content>
      </AuthCard>
    );
  }

  return (
    <AuthCard>
      <AuthCard.Header
        title="Set a new password"
        description="Choose a new password for your account."
      />
      <AuthCard.Content
        schema={schema}
        defaultValues={{ password: "", confirmPassword: "" }}
        onSubmit={handleSubmit}
        submitLabel="Reset password"
        pendingLabel="Updating…"
        prompt={{
          text: "Remembered it?",
          linkText: "Back to sign in",
          href: "/sign-in",
        }}
        fields={[
          {
            name: "password",
            label: "New password",
            type: "password",
            autoComplete: "new-password",
            placeholder: "••••••••",
          },
          {
            name: "confirmPassword",
            label: "Confirm new password",
            type: "password",
            autoComplete: "new-password",
            placeholder: "••••••••",
          },
        ]}
      />
    </AuthCard>
  );
};

const Page = () => (
  <Suspense fallback={null}>
    <ResetPasswordInner />
  </Suspense>
);

export default Page;
