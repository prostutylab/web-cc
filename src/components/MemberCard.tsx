import { Briefcase } from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa6";
import MemberPhoto from "@/components/MemberPhoto";
import type { MemberRow } from "@/lib/members";

const SIZES = "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw";

// Only web addresses are used for social links.
function safeUrl(url: string | null): string | null {
  if (!url) return null;
  try {
    const u = new URL(/^[a-z]+:/i.test(url) ? url : `https://${url}`);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

// One person. Every card has the same parts in the same places: photo (same
// shape, same crop), name, a two-line role area, and a bar of social links at the
// bottom. Social links sit in that bar, never on top of the photo. For alumni,
// the current company and role show only when they were filled in.
export default function MemberCard({
  member,
  alumni = false,
}: {
  member: MemberRow;
  alumni?: boolean;
}) {
  const facebook = safeUrl(member.facebookUrl);
  const linkedin = safeUrl(member.linkedinUrl);
  const work = [member.currentRole, member.currentCompany]
    .filter(Boolean)
    .join(" at ");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-[var(--shadow-sm)]">
      <MemberPhoto src={member.imageUrl} name={member.name} sizes={SIZES} />

      <div className="flex flex-1 flex-col p-4">
        <h3 className="heading-4 text-base leading-snug">{member.name}</h3>
        <p className="mt-1 min-h-10 text-sm leading-snug text-muted line-clamp-2">
          {member.designation
            ? alumni
              ? `Former ${member.designation}`
              : member.designation
            : " "}
        </p>
        {alumni && work && (
          <p className="mt-2 flex items-start gap-1.5 text-sm font-medium text-heading">
            <Briefcase
              size={14}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-primary"
            />
            <span className="line-clamp-2">{work}</span>
          </p>
        )}
        {alumni && (
          <p className="mt-auto pt-2 text-xs text-subtle">Batch {member.batch}</p>
        )}
      </div>

      {/* Social bar: always the same height so cards line up */}
      <div className="flex h-14 items-center gap-1 border-t border-border px-2">
        {facebook && (
          <a
            href={facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on Facebook`}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#1877f2] transition-colors hover:bg-surface-subtle"
          >
            <FaFacebook size={20} aria-hidden="true" />
          </a>
        )}
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#0a66c2] transition-colors hover:bg-surface-subtle"
          >
            <FaLinkedin size={20} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
