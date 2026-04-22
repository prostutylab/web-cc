"use client";

import React, { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatJobType, formatWorkMode } from "@/utils/jobs";
import { motion, useInView } from "framer-motion";

interface Job {
  id: string;
  company: string;
  position: string;
  location: string;
  type: string;
  workMode: string;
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
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.07, ease: EASE },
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

    return jobs.filter(
      (job) =>
        job.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills?.some((skill) =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );
  }, [searchTerm, jobs]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handlePageChange = (page: number) => {
    router.push(`/jobs?page=${page}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-[#1877f2] via-[#1877f2]/90 to-[#0b2630] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-10 uppercase">
            Discover Career Opportunities
          </h1>

          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for jobs, companies, or skills..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full px-6 py-4 rounded-xl bg-white text-gray-900 text-base sm:text-lg focus:outline-none focus:ring-4 focus:ring-white/40 shadow-lg"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-lg hover:bg-blue-600 transition-colors duration-300">
                <svg
                  className="w-5 h-5"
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
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {filteredJobs.length} Jobs Found
            {searchTerm && (
              <span className="text-lg font-normal text-gray-600 block mt-2">
                Search results for {searchTerm}
              </span>
            )}
          </h2>
        </div>

        {filteredJobs.length > 0 ? (
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {filteredJobs.map((job, i) => (
              <motion.div
                key={job.id}
                variants={cardVariants}
                initial="hidden"
                animate={gridInView ? "visible" : "hidden"}
                custom={i}
                className="bg-white rounded-2xl flex flex-col justify-between border-2 border-blue-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-blue-400"
              >
                <div className="p-6">
                  <div className="text-center">
                    <img
                      src={job.companyImage}
                      className="w-32 h-20 object-cover object-center"
                      alt=""
                    />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {job.position}
                  </h4>
                  <p className="text-gray-600 mb-4">{job.company}</p>
                  <div className="flex gap-2 mb-4">
                    <span className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      {formatWorkMode(job.workMode)}
                    </span>
                    <span className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      {formatJobType(job.type)}
                    </span>
                  </div>
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-primary">
                        Required Skill
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.slice(0, 2).map((skill, index) => (
                        <span
                          key={index}
                          className="border border-blue-300 text-primary px-3 py-1 rounded-lg text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <Link href={`/jobs/${job.id}`}>
                  <div className="bg-blue-100 hover:bg-blue-200 transition-colors duration-300 cursor-pointer">
                    <div className="text-center py-4">
                      <span className="text-primary font-semibold text-lg">
                        VIEW
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No jobs found matching your search criteria.
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded-lg border ${
                  currentPage === page
                    ? "bg-primary text-white border-primary"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
