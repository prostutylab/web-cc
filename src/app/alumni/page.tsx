"use client";

import MemberCard from "@/components/MemberCard";
import LoadingContent from "@/components/MembersLoadingContent";
import Pagination from "@/components/Pagination";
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
  batch?: string | null;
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
  batch?: string;
}

const fetchAlumni = async (
  params: ApiParams = {}
): Promise<ApiResponse | undefined> => {
  const { page = 1, limit = 12, batch = "all" } = params;

  // Build query parameters
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...(batch !== "all" && { batch }),
  });

  try {
    const response = await fetch(`/api/alumni?${queryParams}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching alumni:", error);
  }
};

const AlumniPage = () => {
  const [alumni, setAlumni] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPrevPage, setHasPrevPage] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState("all");

  const loadAlumni = useCallback(async (page = 1, batch = "all") => {
    setLoading(true);
    try {
      const response = await fetchAlumni({
        page,
        limit: 12,
        batch,
      });

      if (response) {
        setAlumni(response.members);
        setTotalPages(response.totalPages);
        setCurrentPage(response.page);
        setHasNextPage(response.hasNextPage);
        setHasPrevPage(response.hasPrevPage);
      }
    } catch (error) {
      console.error("Error fetching alumni:", error);
      setAlumni([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load alumni when filters change
  useEffect(() => {
    loadAlumni(1, selectedBatch);
    setCurrentPage(1);
  }, [selectedBatch, loadAlumni]);

  const handlePageChange = (page: number) => {
    window.scrollTo({ top: 400 });
    loadAlumni(page, selectedBatch);
  };

  const handleBatchChange = (batch: string) => {
    setSelectedBatch(batch);
  };

  // Define your batch categories here
  const batches = [
    { id: "all", label: "All Batches" },
    { id: "2024", label: "Batch 2024" },
    { id: "2023", label: "Batch 2023" },
    { id: "2022", label: "Batch 2022" },
    { id: "2021", label: "Batch 2021" },
    { id: "2020", label: "Batch 2020" },
    // Add more batches as needed
  ];

  return (
    <>
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6">
            Our Alumni
          </h1>

          <div className="inline-flex items-center justify-center mb-6">
            <span className="block w-20 h-1 rounded-full bg-white/60"></span>
          </div>

          <p className="text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed text-white/90">
            Meet our accomplished alumni who have made significant contributions
            to the Career Club and continue to inspire us.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Batch Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {batches.map((batch) => (
              <button
                key={batch.id}
                onClick={() => handleBatchChange(batch.id)}
                className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full border font-medium transition-all duration-300 ${
                  selectedBatch === batch.id
                    ? "bg-primary text-white shadow-lg "
                    : "bg-white text-gray-700 hover:bg-blue-50 border-gray-200"
                }`}
              >
                {batch.label}
              </button>
            ))}
          </div>

          {/* Loading State */}
          {loading ? (
            <LoadingContent />
          ) : (
            <>
              {/* Alumni Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 mb-12">
                {alumni.map((member) => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </div>

              {/* No Results */}
              {alumni.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">
                    No alumni found in this batch.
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

export default AlumniPage;
