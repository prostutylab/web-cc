"use client";

import MemberCard from "@/components/MemberCard";
import { sortMembersByDesignation } from "@/utils/members";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export interface Member {
  id: string;
  name: string;
  designation: string | null;
  facebookUrl: string;
  linkedinUrl: string;
  imageUrl: string;
  createdAt: string;
  status: "current" | "alumni";
  panel:
    | "executive"
    | "sub_executive"
    | "executive_member"
    | "general_member"
    | "advisory";
}

interface ApiResponse {
  members: Member[];
  total: number;
  page: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

interface ApiParams {
  page?: number;
  limit?: number;
  panel?: string;
}

const fetchMembers = async (
  params: ApiParams = {}
): Promise<ApiResponse | undefined> => {
  const { page = 1, limit = 12, panel = "all" } = params;

  // Build query parameters
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    status: "current", // Only current members
    ...(panel !== "all" && { panel }),
  });

  try {
    // Replace with your actual API endpoint
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/members?${queryParams}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Sort the members by designation priority on the client side
    const sortedMembers = sortMembersByDesignation(data.members, panel);

    return {
      ...data,
      members: sortedMembers,
    };
  } catch (error) {
    console.error("Error fetching members:", error);
  }
};

const Pagination = ({
  currentPage,
  totalPages,
  hasNextPage,
  hasPrevPage,
  onPageChange,
  loading,
}: {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  onPageChange: (page: number) => void;
  loading: boolean;
}) => {
  const generatePageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);

      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="text-sm text-gray-600">
        Page {currentPage} of {totalPages}
      </div>

      <div className="flex items-center flex-wrap gap-2 justify-center">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevPage || loading}
          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {generatePageNumbers().map((page, index) =>
          typeof page === "number" ? (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              disabled={loading}
              className={`p-2 text-sm font-medium rounded-full min-w-[40px] ${
                currentPage === page
                  ? "bg-[#0A5FD2] text-white"
                  : "bg-[#0A5FD236] text-[#0A5FD2] hover:bg-[#0A5FD220]"
              }`}
            >
              {page}
            </button>
          ) : (
            <span
              key={`ellipsis-${index}`}
              className="px-2 text-gray-400 text-sm select-none"
            >
              {page}
            </span>
          )
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage || loading}
          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const MembersPage = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPrevPage, setHasPrevPage] = useState(false);
  const [selectedPanel, setSelectedPanel] = useState("all");

  const loadMembers = useCallback(async (page = 1, panel = "all") => {
    setLoading(true);
    try {
      const response = await fetchMembers({
        page,
        limit: 12,
        panel,
      });

      if (response) {
        setMembers(response.members);
        setTotalPages(response.totalPages);

        setCurrentPage(response.page);
        setHasNextPage(response.hasNextPage);
        setHasPrevPage(response.hasPrevPage);
      }
      console.log(response?.members);
    } catch (error) {
      console.error("Error fetching members:", error);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load members when filters change
  useEffect(() => {
    loadMembers(1, selectedPanel);
    setCurrentPage(1);
  }, [selectedPanel, loadMembers]);

  const handlePageChange = (page: number) => {
    window.scrollTo({ top: 400 });
    loadMembers(page, selectedPanel);
  };

  const handlePanelChange = (panel: string) => {
    setSelectedPanel(panel);
  };

  const LoadingContent = () => {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-tl-4xl rounded-br-4xl shadow-lg overflow-hidden animate-pulse"
          >
            <div className="h-64 bg-gray-300"></div>
            <div className="p-6">
              <div className="h-6 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 rounded mb-4"></div>
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const categories = [
    { id: "advisory", label: "Advisory" },
    { id: "all", label: "All Members" },
    { id: "executive", label: "Executive Panel" },
    { id: "sub_executive", label: "Sub-Executive Panel" },
    { id: "executive_member", label: "Executive Members" },
    { id: "general_member", label: "General Members" },
  ];
  return (
    <>
      <section className="relative py-20 sm:py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-white to-primary">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-10"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl uppercase sm:text-5xl lg:text-6xl font-extrabold text-primary mb-8 leading-tight">
            Our Members
          </h1>
          <div className="bg-white/10 backdrop-blur-sm text-primary rounded-xl p-6 sm:p-8 max-w-4xl mx-auto border border-white/20">
            <p className="text-xl sm:text-2xl font-bold">
              Meet the our talented and dedicated team members who works
              tirelessly to achieve the career club`s goals successfully
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handlePanelChange(category.id)}
                className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full border font-medium transition-all duration-300 ${
                  selectedPanel === category.id
                    ? "bg-primary text-white shadow-lg "
                    : "bg-white text-gray-700 hover:bg-blue-50 border-gray-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Loading State */}
          {loading ? (
            <LoadingContent />
          ) : (
            <>
              {/* Members Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 mb-12">
                {members.map((member) => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </div>

              {/* No Results */}
              {members.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">
                    No members found in this panel.
                  </p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  hasNextPage={hasNextPage}
                  hasPrevPage={hasPrevPage}
                  onPageChange={handlePageChange}
                  loading={loading}
                />
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default MembersPage;
