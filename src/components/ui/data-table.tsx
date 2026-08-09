/**
 * Data Table Component — Professional table UI for admin pages
 */
"use client";

import React, { useState } from "react";
import { cn } from "@/src/utils";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";

export interface ColumnDef<T> {
  id: string;
  header: string;
  accessorKey: keyof T;
  cell?: (value: any, row: T) => React.ReactNode;
  width?: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
}

interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  rowKey: keyof T;
  renderRow?: (row: T) => React.ReactNode;
  striped?: boolean;
  hoverable?: boolean;
  compact?: boolean;
}

type SortConfig = {
  key: string;
  direction: "asc" | "desc";
};

/**
 * Professional Data Table Component
 */
export function DataTable<T>({
  columns,
  data,
  rowKey,
  renderRow,
  striped = true,
  hoverable = true,
  compact = false,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  // Handle sorting
  const handleSort = (columnId: string) => {
    setSortConfig((prev) => {
      if (prev?.key === columnId) {
        return prev.direction === "asc"
          ? { key: columnId, direction: "desc" }
          : null;
      }
      return { key: columnId, direction: "asc" };
    });
  };

  // Sort data
  let sortedData = [...data];
  if (sortConfig) {
    const column = columns.find((c) => c.id === sortConfig.key);
    if (column) {
      sortedData.sort((a, b) => {
        const aVal = a[column.accessorKey];
        const bVal = b[column.accessorKey];

        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
  }

  return (
    <div className="overflow-x-auto border border-slate-800 rounded-lg">
      <table className="w-full text-sm">
        {/* Header */}
        <thead className="border-b border-slate-800 bg-slate-900/50 sticky top-0">
          <tr>
            {columns.map((column) => (
              <th
                key={column.id}
                className={cn(
                  "px-6 py-4 font-semibold text-slate-200 text-left",
                  compact && "px-4 py-2",
                  column.align === "center" && "text-center",
                  column.align === "right" && "text-right"
                )}
                style={column.width ? { width: column.width } : {}}
              >
                <button
                  onClick={() =>
                    column.sortable && handleSort(column.id)
                  }
                  className={cn(
                    "flex items-center gap-2 font-semibold",
                    column.sortable && "cursor-pointer hover:text-blue-400"
                  )}
                >
                  {column.header}
                  {column.sortable && (
                    <SortIcon
                      direction={
                        sortConfig?.key === column.id
                          ? sortConfig.direction
                          : undefined
                      }
                    />
                  )}
                </button>
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {sortedData.map((row, index) => (
            <tr
              key={String(row[rowKey])}
              className={cn(
                "border-b border-slate-800/50 transition-colors",
                striped && index % 2 === 1 && "bg-slate-900/20",
                hoverable && "hover:bg-slate-900/40"
              )}
            >
              {columns.map((column) => {
                const value = row[column.accessorKey];
                const content = column.cell
                  ? column.cell(value, row)
                  : String(value);

                return (
                  <td
                    key={column.id}
                    className={cn(
                      "px-6 py-4 text-slate-300",
                      compact && "px-4 py-2",
                      column.align === "center" && "text-center",
                      column.align === "right" && "text-right"
                    )}
                  >
                    {content}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Empty state */}
      {sortedData.length === 0 && (
        <div className="flex items-center justify-center py-12 text-center">
          <div>
            <p className="text-slate-400 font-medium mb-1">No data found</p>
            <p className="text-xs text-slate-500">
              Try adjusting your filters or search terms
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Sort icon indicator
 */
function SortIcon({
  direction,
}: {
  direction?: "asc" | "desc";
}) {
  if (direction === "asc") {
    return <ChevronUp className="h-3 w-3 text-blue-400" />;
  }
  if (direction === "desc") {
    return <ChevronDown className="h-3 w-3 text-blue-400" />;
  }
  return <ChevronsUpDown className="h-3 w-3 text-slate-600" />;
}

/**
 * Table action buttons group
 */
export function TableActions({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-2">{children}</div>
  );
}

/**
 * Table pagination
 */
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function TablePagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  return (
    <div className="flex items-center justify-between mt-6">
      <p className="text-sm text-slate-400">
        Page <span className="font-semibold">{currentPage}</span> of{" "}
        <span className="font-semibold">{totalPages}</span>
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 rounded-lg border border-slate-800 text-white hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }).map((_, i) => {
          const page = i + 1;
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={cn(
                "px-3 py-2 rounded-lg border transition-colors",
                currentPage === page
                  ? "border-blue-500 bg-blue-500/20 text-blue-400"
                  : "border-slate-800 text-slate-400 hover:border-slate-700"
              )}
            >
              {page}
            </button>
          );
        })}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 rounded-lg border border-slate-800 text-white hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}
