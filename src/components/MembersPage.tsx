"use client";

import MemberCard from "@/components/MemberCard";
import LoadingContent from "@/components/MembersLoadingContent";
import Pagination from "@/components/Pagination";
import { Member, MembersApiResponse } from "@/types";
import { sortMembersByDesignation } from "@/utils/members";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface ApiParams {
  page?: number;
  limit?: number;
  panel?: string;
}

const fetchMembers = async (
  params: ApiParams = {}
): Promise<MembersApiResponse | undefined> => {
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
      // `https://cc-web-server.onrender.com/api/members?${queryParams}`,
      `/api/members?${queryParams}`,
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

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.05, ease: EASE },
  }),
};

const MembersPage = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPrevPage, setHasPrevPage] = useState(false);
  const [selectedPanel, setSelectedPanel] = useState("all");

  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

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
      <section
        ref={heroRef}
        className="relative py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6 text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
          >
            Our Members
          </motion.h1>

          <motion.div
            className="inline-flex items-center justify-center mb-6"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={heroInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <span className="block w-20 h-1 rounded-full bg-white/60"></span>
          </motion.div>

          <motion.p
            className="text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed text-white/90"
            initial={{ opacity: 0, y: 16 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
          >
            Meet our talented and dedicated team members who work tirelessly to
            achieve the Career Club&apos;s goals successfully.
          </motion.p>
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
                {members.map((member, i) => (
                  <motion.div
                    key={member.id}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                  >
                      <MemberCard member={member} />
                  </motion.div>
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
