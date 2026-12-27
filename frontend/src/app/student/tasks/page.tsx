"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Clock, Code2 } from "lucide-react";

import { Badge } from "@components/ui/badge";
import { Button } from "@components/ui/button";
import { Card } from "@components/ui/card";
import { Input } from "@components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@components/ui/tabs";
import { LoadingState } from "@components/common";
import {
  EmptyState,
  ErrorState,
  PageContainer,
  PageHeader,
} from "@components/shared";
import { SubmissionStatusBadge } from "@features/submissions";
import { TaskSubmitDialog } from "@features/tasks";
import {
  TASK_PROGRESS_FILTER_TABS,
  TASK_SORT_OPTIONS,
  TASK_TYPE_ICON,
  TASK_TYPE_OPTIONS,
  type TaskProgressFilter,
  type TaskSort,
} from "@constants/tasks";
import { APP_ART } from "@constants/shared/app-illustrations";
import { isCohortEnded } from "@features/cohorts";
import { CohortSwitcher, useStudentDashboard } from "@features/dashboard";
import { useSubmissions } from "@features/submissions";
import { sortTasks, useTasks } from "@features/tasks";
import { useSelectedCohort } from "@contexts";
import { cn, formatCalendarDate, isCalendarDayOver } from "@utils";
import type { Submission, Task, TaskType } from "@types";

type TypeFilter = TaskType | "all";

const Page = () => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [progressFilter, setProgressFilter] =
    useState<TaskProgressFilter>("all");
  const [sort, setSort] = useState<TaskSort>("due");
  // Captured once at mount so overdue checks stay pure across re-renders.
  const [now] = useState(() => Date.now());

  const { selectedCohortId } = useSelectedCohort();
  const {
    data: dashboard,
    isLoading: dashboardLoading,
    error: dashboardError,
    refetch: refetchDashboard,
  } = useStudentDashboard(selectedCohortId);
  const cohortId = dashboard?.cohort?.id;
  const {
    data: tasks = [],
    isLoading: tasksLoading,
    error: tasksError,
    refetch: refetchTasks,
  } = useTasks(cohortId);
  const { data: submissions = [], refetch: refetchSubmissions } =
    useSubmissions();

  // Work sent from this page shows straight away, before the list reloads,
  // so the task never offers Submit a second time. Loaded data wins.
  const [justSubmitted, setJustSubmitted] = useState<Submission[]>([]);
  const submissionByTaskId = useMemo(
    () => new Map([...justSubmitted, ...submissions].map((s) => [s.taskId, s])),
    [justSubmitted, submissions],
  );

  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = tasks.filter((task) => {
      if (typeFilter !== "all" && task.type !== typeFilter) return false;
      const progress = submissionByTaskId.get(task.id)?.status ?? "todo";
      if (progressFilter !== "all" && progress !== progressFilter) return false;
      if (query && !task.title.toLowerCase().includes(query)) return false;
      return true;
    });

    return sortTasks(filtered, sort);
  }, [tasks, submissionByTaskId, search, typeFilter, progressFilter, sort]);

  // Keep stale data on screen while switching cohorts so the page (and the
  // switcher) don't flash back to the loading state.
  if (!dashboard) {
    return (
      <PageContainer>
        <PageHeader
          title="Tasks"
          description={dashboardError ? undefined : "Loading…"}
        />
        {dashboardError && (
          <ErrorState what="your tasks" onRetry={refetchDashboard} />
        )}
      </PageContainer>
    );
  }

  if (!dashboard.cohort) {
    return (
      <PageContainer>
        <PageHeader
          title="Tasks"
          description="Enroll in a cohort to see your assignments."
        />
        <EmptyState
          message="You are not enrolled in a cohort yet."
          art={APP_ART.cohort}
        />
      </PageContainer>
    );
  }

  const cohort = dashboard.cohort;
  const cohortEnded = isCohortEnded(cohort);
  const hasTasks = !tasksLoading && tasks.length > 0;

  return (
    <PageContainer>
      <PageHeader
        title="Tasks"
        description={
          hasTasks
            ? `${cohort.name} — ${visibleTasks.length} of ${tasks.length} tasks`
            : cohort.name
        }
        actions={
          <CohortSwitcher
            cohorts={dashboard.cohorts}
            activeCohortId={cohort.id}
            disabled={dashboardLoading}
          />
        }
      />

      {hasTasks && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              placeholder="Search tasks…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="sm:flex-1"
            />
            <Select
              value={typeFilter}
              onValueChange={(v) => setTypeFilter(v as TypeFilter)}
            >
              <SelectTrigger className="sm:w-44">
                <SelectValue placeholder="All types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                {TASK_TYPE_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={(v) => setSort(v as TaskSort)}>
              <SelectTrigger className="sm:w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TASK_SORT_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    Sort: {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Tabs
            value={progressFilter}
            onValueChange={(v) => setProgressFilter(v as TaskProgressFilter)}
          >
            <TabsList>
              {TASK_PROGRESS_FILTER_TABS.map(({ value, label }) => (
                <TabsTrigger key={value} value={value}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      )}

      {tasksLoading ? (
        <LoadingState message="Loading tasks…" />
      ) : tasksError ? (
        <ErrorState what="your tasks" onRetry={refetchTasks} />
      ) : tasks.length === 0 ? (
        <EmptyState
          message="No tasks have been published for your cohort yet."
          art={APP_ART.tasks}
        />
      ) : visibleTasks.length === 0 ? (
        <EmptyState
          message="No tasks match your filters."
          art={APP_ART.noResults}
        />
      ) : (
        <div className="space-y-3">
          {visibleTasks.map((task) => {
            const submission = submissionByTaskId.get(task.id);
            const progress = submission?.status ?? "todo";
            const isOverdue =
              !!task.dueDate &&
              isCalendarDayOver(task.dueDate, now) &&
              (progress === "todo" || progress === "needs_work");
            const Icon = TASK_TYPE_ICON[task.type] ?? Code2;
            return (
              <Card
                key={task.id}
                className={cn(
                  "hover:shadow-md transition-shadow",
                  isOverdue && "border-destructive/40",
                )}
              >
                {/* On phones the status drops under the text, so the title
                    and the date keep the full width. */}
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-4">
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-forge/10 flex items-center justify-center text-primary-strong shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/student/tasks/${task.id}`}
                        className="line-clamp-2 font-semibold hover:underline sm:block sm:truncate"
                      >
                        {task.title}
                      </Link>
                      {task.description && (
                        <p className="text-sm text-muted-foreground truncate mt-0.5">
                          {task.description}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
                        <Badge variant="outline" className="capitalize text-xs">
                          {task.type}
                        </Badge>
                        {task.dueDate && (
                          <span
                            className={cn(
                              "text-xs flex items-center gap-1 whitespace-nowrap",
                              isOverdue
                                ? "text-destructive font-medium"
                                : "text-muted-foreground",
                            )}
                          >
                            <Clock className="h-3 w-3" />
                            {isOverdue ? "Overdue · " : "Due "}
                            {formatCalendarDate(task.dueDate)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 pl-14 sm:pl-0">
                    {submission ? (
                      <SubmissionStatusBadge status={submission.status} />
                    ) : cohortEnded ? (
                      <span className="text-xs text-muted-foreground">
                        Cohort ended
                      </span>
                    ) : (
                      <Button size="sm" onClick={() => setSelectedTask(task)}>
                        Submit
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {selectedTask && (
        <TaskSubmitDialog
          task={selectedTask}
          open={!!selectedTask}
          onOpenChange={(open) => {
            if (!open) setSelectedTask(null);
          }}
          onSubmitted={(submission) => {
            setJustSubmitted((prev) => [...prev, submission]);
            refetchSubmissions();
          }}
        />
      )}
    </PageContainer>
  );
};

export default Page;
