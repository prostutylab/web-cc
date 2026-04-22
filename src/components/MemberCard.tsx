"use client";

import Link from "next/link";
import { Member } from "@/types";
import { FaFacebook, FaLinkedin } from "react-icons/fa6";

const MemberCard = ({ member }: { member: Member }) => {
  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded-3xl h-full transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-2"
      style={{
        background: "var(--surface)",
        boxShadow: "var(--shadow-md)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 20px 40px -12px rgba(10, 102, 194, 0.18), 0 8px 16px -8px rgba(0, 0, 0, 0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-md)";
      }}
    >
      {/* Decorative gradient ring that appears on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(135deg, rgba(10,102,194,0.08), transparent 40%, rgba(24,119,242,0.06))",
        }}
      />

      {/* Photo */}
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100">
        {/* Subtle ambient gradient behind photo */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,102,194,0.04) 0%, transparent 60%)",
          }}
        />

        <img
          src={member.imageUrl || "/placeholder.svg"}
          alt={member.name}
          className="absolute inset-0 w-full h-full object-cover object-top transition-all duration-[700ms] ease-out group-hover:scale-[1.08]"
        />

        {/* Glassmorphic overlay with social links — desktop hover interaction */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-end justify-center pb-5">
          <div
            className="absolute inset-0 transition-all duration-500"
            style={{
              background:
                "linear-gradient(180deg, transparent 30%, rgba(8, 30, 45, 0.55) 70%, rgba(8, 30, 45, 0.85) 100%)",
            }}
          />

          <div className="relative flex gap-2.5 translate-y-3 group-hover:translate-y-0 transition-transform duration-400 ease-out">
            {member.facebookUrl && (
              <Link
                href={member.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on Facebook`}
                className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95 backdrop-blur-md"
                style={{
                  background: "rgba(24, 119, 242, 0.95)",
                  boxShadow: "0 4px 12px rgba(24, 119, 242, 0.4)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <FaFacebook className="w-[18px] h-[18px]" />
              </Link>
            )}
            {member.linkedinUrl && (
              <Link
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95 backdrop-blur-md"
                style={{
                  background: "rgba(10, 102, 194, 0.95)",
                  boxShadow: "0 4px 12px rgba(10, 102, 194, 0.4)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <FaLinkedin className="w-[18px] h-[18px]" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Info section */}
      <div className="relative px-5 py-4 flex flex-col gap-2.5 flex-1">
        {/* Thin accent line that animates on hover */}
        <div
          className="absolute top-0 left-5 right-5 h-px transition-all duration-500"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(10,102,194,0.15), transparent)",
          }}
        />

        <div className="flex-1">
          <h3
            className="text-[15px] font-bold leading-snug tracking-tight transition-colors duration-200"
            style={{ color: "var(--text-heading)" }}
          >
            {member.name}
          </h3>
          {member.designation && (
            <p
              className="text-[12px] font-medium mt-1 leading-snug tracking-wide uppercase"
              style={{
                color: "var(--text-muted)",
                letterSpacing: "0.04em",
              }}
            >
              {member.designation}
            </p>
          )}
        </div>

        {/* Mobile/persistent social links — minimal pill-style */}
        {(member.facebookUrl || member.linkedinUrl) && (
          <div className="flex gap-1.5 pt-1 md:hidden">
            {member.facebookUrl && (
              <Link
                href={member.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on Facebook`}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95"
                style={{
                  background: "var(--surface-subtle)",
                  color: "#1877f2",
                }}
              >
                <FaFacebook className="w-4 h-4" />
              </Link>
            )}
            {member.linkedinUrl && (
              <Link
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95"
                style={{
                  background: "var(--surface-subtle)",
                  color: "#0a66c2",
                }}
              >
                <FaLinkedin className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberCard;
