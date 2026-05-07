"use client";

import React, { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatJobType, formatWorkMode } from "@/utils/jobs";
import { motion, useInView } from "framer-motion";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";

interface Job {
  id: string;
  company: string;
  position: string;
  location: string | null;
  type: string;
  workMode: string | null;
  skills: string[];
  companyImage: string;
}

interface JobListProps {
  jobs: Job[];
  total: number;
  totalPages: number;
  currentPage: number;
}

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.06, ease: EASE },
  }),
};

export default function JobList({
  jobs,
  totalPages,
  currentPage,
}: JobListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-60px 0px" });

  const filteredJobs = useMemo(() => {
    if (!searchTerm) return jobs;
    const q = searchTerm.toLowerCase();
    return jobs.filter(
      (job) =>
        job.position.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location?.toLowerCase().includes(q) ||
        job.skills?.some((s) => s.toLowerCase().includes(q))
    );
  }, [searchTerm, jobs]);

  const handlePageChange = (page: number) => {
    router.push(`/jobs?page=${page}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-surface-subtle">
      {/* ── Hero Header ── */}
      <section
        className="relative py-20 sm:py-28 text-white overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, var(--secondary) 0%, #0d2d45 60%, var(--primary) 100%)",
        }}
      >
        <div className="container-content relative text-center">
          <span className="section-label mb-4 inline-block opacity-70">
            BUP Career Club
          </span>
          <h1
            className="font-heading font-extrabold tracking-tight text-white mb-4"
            style={{ fontSize: "clamp(1.75rem, 5vw, 3rem)" }}
          >
            Career Opportunities
          </h1>
          <p className="text-white/60 text-sm sm:text-base mb-8 max-w-md mx-auto">
            Curated job listings for BUP students and alumni.
          </p>

          {/* Search */}
          <div className="max-w-lg mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search jobs, companies, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3.5 pr-12 rounded-xl bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-4 focus:ring-white/20"
                style={{ boxShadow: "var(--shadow-lg)" }}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary p-1.5 rounded-lg">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Job Grid ── */}
      <div className="container-content py-10 sm:py-14">
        {/* Result count */}
        <p className="text-sm text-muted mb-6 sm:mb-8">
          <span className="font-bold text-heading">{filteredJobs.length}</span>{" "}
          {filteredJobs.length === 1 ? "job" : "jobs"} found
          {searchTerm && (
            <span className="text-subtle ml-1">
              for &ldquo;{searchTerm}&rdquo;
            </span>
          )}
        </p>

        {filteredJobs.length > 0 ? (
          <div
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-10 sm:mb-12"
          >
            {filteredJobs.map((job, i) => (
              <motion.div
                key={job.id}
                variants={cardVariants}
                initial="hidden"
                animate={gridInView ? "visible" : "hidden"}
                custom={i}
                className="bg-white rounded-xl flex flex-col overflow-hidden border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Card content */}
                <div className="p-5 flex flex-col flex-1 gap-3">
                  {/* Company logo — natural proportions, top-left */}
                  <img
                    src={job.companyImage}
                    alt={job.company}
                    className="rounded-sm max-h-[60px] max-w-[80px] w-auto object-contain self-start"
                  />

                  {/* Position + company */}
                  <div>
                    <h4 className="font-heading font-bold text-heading text-sm leading-snug line-clamp-2 mb-0.5">
                      {job.position}
                    </h4>
                    <p className="text-muted text-xs truncate">{job.company}</p>
                  </div>

                  {/* Type + workMode badges */}
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-blue-50 text-primary">
                      {formatJobType(job.type)}
                    </span>
                    {job.workMode && (
                      <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-blue-50 text-primary">
                        {formatWorkMode(job.workMode)}
                      </span>
                    )}
                  </div>

                  {/* Location */}
                  {job.location && (
                    <div className="flex items-center gap-1.5 text-subtle text-xs">
                      <MapPin size={11} className="flex-shrink-0" />
                      <span className="truncate">{job.location}</span>
                    </div>
                  )}

                  {/* Skills — max 2, single line, overflow hidden so long names
                      never wrap and make one card taller than its neighbors */}
                  {job.skills.length > 0 && (
                    <div className="mt-auto pt-3 border-t border-gray-100">
                      <p className="text-xs font-medium text-muted mb-1.5">
                        Required Skills
                      </p>
                      <div className="flex gap-1.5 overflow-hidden">
                        {job.skills.slice(0, 2).map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-0.5 rounded bg-gray-100 text-body max-w-[110px] truncate flex-shrink-0"
                          >
                            {skill}
                          </span>
                        ))}
                        {job.skills.length > 2 && (
                          <span className="text-xs text-subtle flex-shrink-0">
                            +{job.skills.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* View Details — outlined button inside card with margin */}
                <div className="px-4 pb-4">
                  <Link href={`/jobs/${job.id}`} className="block">
                    <div className="py-3.5 text-center text-sm font-semibold tracking-wide border-2 border-primary text-primary hover:bg-primary active:bg-primary/80 active:text-white active:scale-95 hover:text-white rounded-xl transition-all duration-200">
                      View Details →
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-muted">
              No jobs found matching your search.
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="mt-3 text-sm text-primary hover:underline"
              >
                Clear search
              </button>
            )}
          </div>
        )}

        {/* ── Pagination ── */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 flex-wrap">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 text-body hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={14} />
              <span className="hidden sm:inline">Previous</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium border transition-colors ${
                    currentPage === page
                      ? "bg-primary text-white border-primary"
                      : "border-gray-200 text-body hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 text-body hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
