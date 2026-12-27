"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, LogOut } from "lucide-react";
import { toast } from "sonner";

import {
  APPLICATION_DRAFT_STORAGE_KEY,
  APPLICATION_FIELDS_BY_SLUG,
  APPLICATION_FORM_SCHEMA,
  APPLICATION_FORM_TOTAL_STEPS,
  APPLICATION_STEP_SLUGS,
  APPLICATION_WIZARD_COPY,
  isApplicationStepSlug,
  type ApplicationFormValues,
  type ApplicationStepSlug,
} from "@constants/applications";
import { Button } from "@components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@components/ui/card";
import { Form } from "@components/ui/form";
import { Progress } from "@components/ui/progress";
import { useCurrentUser } from "@contexts";
import {
  readStorageJson,
  removeStorageItem,
  writeStorageJson,
} from "@utils/storage";
import { ApiError } from "@lib/api-client";
import { cn } from "@utils";
import { AuthShell, authSurface } from "@features/auth";
import { updateProfile } from "@features/profile";
import { createApplication, getMyApplication } from "../../api";

const stepHref = (slug: ApplicationStepSlug) => `/apply/${slug}`;

interface WizardProps {
  /** The current step's form, rendered inside the shared form provider. */
  children: ReactNode;
}

export const Wizard = ({ children }: WizardProps) => {
  const router = useRouter();
  const params = useParams<{ step: string }>();
  const { user, refreshUser, logout } = useCurrentUser();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // The current step is taken from the URL segment; an unknown slug falls back
  // to the first step (the page itself redirects unknown slugs there too).
  const slug: ApplicationStepSlug = isApplicationStepSlug(params.step)
    ? params.step
    : APPLICATION_STEP_SLUGS[0];
  const stepIndex = APPLICATION_STEP_SLUGS.indexOf(slug);
  const isFirstStep = stepIndex <= 0;
  const isLastStep = stepIndex === APPLICATION_STEP_SLUGS.length - 1;

  // Scope the draft key to the current user so different accounts on the
  // same browser never share draft data.
  const draftKey = user?.id
    ? `${APPLICATION_DRAFT_STORAGE_KEY}_${user.id}`
    : null;

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(APPLICATION_FORM_SCHEMA),
    defaultValues: {
      name: "",
      linkedin: "",
      twitter: "",
      github: "",
      portfolio: "",
      telegram: "",
      whatsapp: "",
      country: "",
      videoUrl: "",
      wallet: { chain: "evm" as const, address: "" },
    },
  });

  // If the user already applied, send them to their status page.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const existing = await getMyApplication();
        if (!cancelled && existing) router.replace("/apply/status");
      } catch {
        // Non-fatal: fall through and let them try to apply.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  useEffect(() => {
    if (!draftKey) return;
    const parsed = readStorageJson<Partial<ApplicationFormValues>>(draftKey);
    if (!parsed) return;
    (Object.keys(parsed) as Array<keyof ApplicationFormValues>).forEach(
      (key) => {
        const value = parsed[key];
        if (typeof value === "string") form.setValue(key, value);
      },
    );
  }, [form, draftKey]);

  // Prefill the editable name from the signed-in account, unless the user has
  // already typed one (e.g. restored from a draft above).
  useEffect(() => {
    if (user?.name && !form.getValues("name")) {
      form.setValue("name", user.name);
    }
  }, [form, user?.name]);

  useEffect(() => {
    if (!draftKey) return;
    // React Compiler can't memoize functions returned from useForm; this
    // subscriber only writes to localStorage so it's safe to opt out here.
    // eslint-disable-next-line react-hooks/incompatible-library
    const subscription = form.watch((value) => {
      writeStorageJson(draftKey, value);
    });
    return () => subscription.unsubscribe();
  }, [form, draftKey]);

  const onSubmit = async (data: ApplicationFormValues) => {
    setIsSubmitting(true);
    try {
      // Persist the (possibly edited) name back to the account before applying.
      const trimmedName = data.name.trim();
      if (trimmedName && trimmedName !== (user?.name ?? "")) {
        await updateProfile({ name: trimmedName });
        await refreshUser();
      }
      await createApplication({
        linkedin: data.linkedin || undefined,
        twitter: data.twitter || undefined,
        github: data.github || undefined,
        portfolio: data.portfolio || undefined,
        telegram: data.telegram || undefined,
        whatsapp: data.whatsapp || undefined,
        country: data.country,
        videoUrl: data.videoUrl,
        // Send the single withdrawal address as a one-element array (or none).
        wallets: data.wallet.address.trim()
          ? [{ chain: data.wallet.chain, address: data.wallet.address.trim() }]
          : [],
      });
      if (draftKey) removeStorageItem(draftKey);
      toast.success(APPLICATION_WIZARD_COPY.toast.submitSuccess, {
        description: APPLICATION_WIZARD_COPY.toast.submitSuccessDescription,
      });
      router.push("/apply/status");
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        toast.info(APPLICATION_WIZARD_COPY.toast.alreadySubmitted);
        router.replace("/apply/status");
        return;
      }
      toast.error(
        err instanceof ApiError
          ? err.message
          : APPLICATION_WIZARD_COPY.toast.submitError,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // If a deep-linked submit fails validation, the offending fields may live on
  // an earlier step the user never visited — send them to the first one.
  const onInvalid = (errors: FieldErrors<ApplicationFormValues>) => {
    const firstInvalidSlug = APPLICATION_STEP_SLUGS.find((stepSlug) =>
      APPLICATION_FIELDS_BY_SLUG[stepSlug].some((field) => errors[field]),
    );
    if (firstInvalidSlug && firstInvalidSlug !== slug) {
      router.push(stepHref(firstInvalidSlug));
    }
  };

  const goToNextStep = async () => {
    const valid = await form.trigger(APPLICATION_FIELDS_BY_SLUG[slug]);
    if (valid && !isLastStep) {
      router.push(stepHref(APPLICATION_STEP_SLUGS[stepIndex + 1]));
    }
  };

  const goToPrevStep = () => {
    if (!isFirstStep) {
      router.push(stepHref(APPLICATION_STEP_SLUGS[stepIndex - 1]));
    }
  };

  // The draft is keyed by user id, so it survives for whoever signs back in.
  const handleSignOut = async () => {
    await logout();
    router.push("/");
  };

  return (
    <AuthShell
      aside={
        <div className="flex min-w-0 items-center gap-3">
          {user?.email && (
            <span className="hidden truncate text-sm text-muted-foreground sm:inline">
              {user.email}
            </span>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleSignOut}
            className="shrink-0 bg-white/70"
          >
            <LogOut aria-hidden="true" />
            {APPLICATION_WIZARD_COPY.signOut}
          </Button>
        </div>
      }
    >
      <Card className={cn("w-full max-w-2xl", authSurface)}>
        <CardHeader className="space-y-5 px-6 pt-8 pb-0 sm:px-10 sm:pt-10">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
            <h1 className="u-display text-[2rem] leading-[1.08] text-ink">
              {APPLICATION_WIZARD_COPY.pageTitle}
            </h1>
            <span className="pb-1 text-sm font-medium text-muted-foreground">
              {APPLICATION_WIZARD_COPY.stepIndicator(
                stepIndex + 1,
                APPLICATION_FORM_TOTAL_STEPS,
              )}
            </span>
          </div>
          <Progress
            value={((stepIndex + 1) / APPLICATION_FORM_TOTAL_STEPS) * 100}
            className="h-1.5"
          />
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit, onInvalid)}>
            <CardContent className="space-y-6 px-6 pt-8 pb-8 sm:px-10">
              {children}
            </CardContent>
            <CardFooter className="justify-between gap-3 border-t border-ink/10 px-6 py-6 sm:px-10 sm:py-8">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={goToPrevStep}
                disabled={isFirstStep}
                className="bg-white/70"
              >
                {APPLICATION_WIZARD_COPY.actions.back}
              </Button>
              {!isLastStep ? (
                <Button type="button" size="lg" onClick={goToNextStep}>
                  {APPLICATION_WIZARD_COPY.actions.next}
                  <ArrowRight aria-hidden="true" />
                </Button>
              ) : (
                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting
                    ? APPLICATION_WIZARD_COPY.actions.submitting
                    : APPLICATION_WIZARD_COPY.actions.submit}
                </Button>
              )}
            </CardFooter>
          </form>
        </Form>
      </Card>
    </AuthShell>
  );
};
