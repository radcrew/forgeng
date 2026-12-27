"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { LoadingState } from "@components/common";
import type { Illustration } from "@constants/shared/illustration";
import { Button } from "@components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@components/ui/select";
import { PAGE_SIZE_OPTIONS } from "@constants/shared/pagination";
import { EmptyState, PageContainer, PageHeader, type PageMaxWidth } from "./index";

export interface PaginatedData<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}

export interface ListPageLayoutProps<
    T,
    TFilter extends string = string,
    TData extends PaginatedData<T> = PaginatedData<T>,
> {
    /** Title and description for the page header */
    header: {
        title: string;
        description: string;
    };

    /** Data fetching hook that takes (filter, page, pageSize) */
    useData: (
        filter: TFilter,
        page: number,
        pageSize: number,
    ) => { data?: TData; isLoading: boolean };

    /** Filter tabs/selector component */
    filterComponent?: React.ReactNode;

    /** Current filter value */
    filter: TFilter;


    /** List component to render items (handle selection inside it) */
    listComponent: React.ComponentType<{ items: T[] }>;

    /** Empty state message */
    emptyMessage?: string;

    /** Illustration shown above the empty state message */
    emptyArt?: Illustration;

    /** Loading message */
    loadingMessage?: string;

    /** Max container width (default: "5xl") */
    maxWidth?: PageMaxWidth;
}

export const ListPageLayout = <
    T,
    TFilter extends string = string,
    TData extends PaginatedData<T> = PaginatedData<T>,
>({
    header,
    useData,
    filterComponent,
    filter,
    listComponent: ListComponent,
    emptyMessage = "No items found.",
    emptyArt,
    loadingMessage = "Loading…",
    maxWidth = "wide",
}: ListPageLayoutProps<T, TFilter, TData>) => {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);

    // A new filter starts at page 1; staying on page 3 of the old filter
    // would show an empty list when the new one has fewer pages.
    const [pageFilter, setPageFilter] = useState(filter);
    if (pageFilter !== filter) {
        setPageFilter(filter);
        setPage(1);
    }

    const { data, isLoading } = useData(filter, page, pageSize);

    const items = data?.items ?? [];
    const total = data?.total ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    const handlePageSizeChange = (value: string) => {
        setPageSize(Number(value));
        setPage(1);
    };

    return (
        <PageContainer maxWidth={maxWidth}>
            <PageHeader title={header.title} description={header.description} />

            {filterComponent}

            <p className="text-sm text-muted-foreground">
                {isLoading
                    ? "Loading…"
                    : `${total} ${total === 1 ? "item" : "items"}`}
            </p>

            {isLoading ? (
                <LoadingState message={loadingMessage} />
            ) : items.length === 0 ? (
                <EmptyState message={emptyMessage} art={emptyArt} />
            ) : (
                <ListComponent items={items} />
            )}

            {total > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-2">
                    <div className="flex items-center gap-2">
                        <span className="whitespace-nowrap text-sm text-muted-foreground">Per page</span>
                        <Select value={String(pageSize)} onValueChange={handlePageSizeChange}>
                            <SelectTrigger className="h-8 w-[72px]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {PAGE_SIZE_OPTIONS.map((n) => (
                                    <SelectItem key={n} value={String(n)}>
                                        {n}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page <= 1 || isLoading}
                        >
                            <ChevronLeft className="h-4 w-4" />
                            Previous
                        </Button>
                        <span className="whitespace-nowrap text-sm text-muted-foreground">
                            Page {page} of {totalPages}
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            disabled={page >= totalPages || isLoading}
                        >
                            Next
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            )}
        </PageContainer>
    );
};
