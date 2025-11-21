// app/admin/members/components/MembersFilter.tsx
"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";

interface MembersFilterProps {
  batches: number[];
  currentFilters: {
    panel?: string;
    status?: string;
    batch?: string;
    search?: string;
  };
}

// Define enums directly in client component to avoid importing Prisma types
const Panel = {
  executive: "executive",
  sub_executive: "sub_executive",
  executive_member: "executive_member",
  general_member: "general_member",
  advisory: "advisory",
} as const;

const Status = {
  current: "current",
  alumni: "alumni",
} as const;

export default function MembersFilter({
  batches,
  currentFilters,
}: MembersFilterProps) {
  const router = useRouter();
//   const searchParams = useSearchParams();
  const searchTimeoutRef = useRef<NodeJS.Timeout>(null);

  // Initialize state from URL params
  const [searchValue, setSearchValue] = useState(currentFilters.search || "");
  const [panelValue, setPanelValue] = useState(currentFilters.panel || "");
  const [statusValue, setStatusValue] = useState(currentFilters.status || "");
  const [batchValue, setBatchValue] = useState(currentFilters.batch || "");

  // Sync state when URL changes (browser back/forward)
  useEffect(() => {
    setSearchValue(currentFilters.search || "");
    setPanelValue(currentFilters.panel || "");
    setStatusValue(currentFilters.status || "");
    setBatchValue(currentFilters.batch || "");
  }, [
    currentFilters.search,
    currentFilters.panel,
    currentFilters.status,
    currentFilters.batch,
  ]);

  const applyFilters = (filters: {
    search?: string;
    panel?: string;
    status?: string;
    batch?: string;
  }) => {
    const params = new URLSearchParams();

    if (filters.search) params.set("search", filters.search);
    if (filters.panel) params.set("panel", filters.panel);
    if (filters.status) params.set("status", filters.status);
    if (filters.batch) params.set("batch", filters.batch);

    const queryString = params.toString();
    router.push(`/admin/members${queryString ? `?${queryString}` : ""}`, {
      scroll: false,
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);

    // Clear existing timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Set new timeout
    searchTimeoutRef.current = setTimeout(() => {
      applyFilters({
        search: value,
        panel: panelValue,
        status: statusValue,
        batch: batchValue,
      });
    }, 500);
  };

  const handlePanelChange = (value: string) => {
    setPanelValue(value);
    applyFilters({
      search: searchValue,
      panel: value,
      status: statusValue,
      batch: batchValue,
    });
  };

  const handleStatusChange = (value: string) => {
    setStatusValue(value);
    applyFilters({
      search: searchValue,
      panel: panelValue,
      status: value,
      batch: batchValue,
    });
  };

  const handleBatchChange = (value: string) => {
    setBatchValue(value);
    applyFilters({
      search: searchValue,
      panel: panelValue,
      status: statusValue,
      batch: value,
    });
  };

  const clearFilters = () => {
    setSearchValue("");
    setPanelValue("");
    setStatusValue("");
    setBatchValue("");
    router.push("/admin/members", { scroll: false });
  };

  const hasActiveFilters =
    panelValue || statusValue || batchValue || searchValue;

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Name Search */}
        <div>
          <label
            htmlFor="search"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Search by Name
          </label>
          <input
            id="search"
            type="text"
            placeholder="Enter name..."
            value={searchValue}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Panel Filter */}
        <div>
          <label
            htmlFor="panel"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Panel
          </label>
          <select
            id="panel"
            value={panelValue}
            onChange={(e) => handlePanelChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
          >
            <option value="">All Panels</option>
            <option value={Panel.executive}>Executive</option>
            <option value={Panel.sub_executive}>Sub Executive</option>
            <option value={Panel.executive_member}>Executive Member</option>
            <option value={Panel.general_member}>General Member</option>
            <option value={Panel.advisory}>Advisory</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label
            htmlFor="status"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Status
          </label>
          <select
            id="status"
            value={statusValue}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
          >
            <option value="">All Status</option>
            <option value={Status.current}>Current</option>
            <option value={Status.alumni}>Alumni</option>
          </select>
        </div>

        {/* Batch Filter */}
        <div>
          <label
            htmlFor="batch"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Batch
          </label>
          <select
            id="batch"
            value={batchValue}
            onChange={(e) => handleBatchChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
          >
            <option value="">All Batches</option>
            {batches.map((batch) => (
              <option key={batch} value={batch}>
                Batch {batch}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
