import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  FileText,
  Mic,
  Tag,
  Ticket,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import prisma from "@/lib/prisma";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

type Tile = {
  label: string;
  href: string;
  icon: LucideIcon;
  value: number | string;
  note?: string;
};

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login-admin");
  }

  const [
    members,
    registrations,
    micTotal,
    micPending,
    micRevenue,
    boardIn,
    cvs,
    jobs,
    coupons,
    companies,
    latestMic,
  ] = await Promise.all([
    prisma.member.count(),
    prisma.registration.count(),
    prisma.micRegistration.count(),
    prisma.micRegistration.count({ where: { verified: false } }),
    prisma.micRegistration.aggregate({
      where: { verified: true },
      _sum: { amount: true },
    }),
    prisma.boardInRegistration.count(),
    prisma.cvBank.count(),
    prisma.job.count(),
    prisma.coupon.count(),
    prisma.affiliatedCompany.count(),
    prisma.micRegistration.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        fullName: true,
        segment: true,
        amount: true,
        verified: true,
        createdAt: true,
      },
    }),
  ]);

  const tiles: Tile[] = [
    {
      label: "MIC registrations",
      href: "/admin/mic-registrations",
      icon: Mic,
      value: micTotal,
      note: `${micPending} waiting for confirmation`,
    },
    {
      label: "MIC confirmed revenue",
      href: "/admin/mic-registrations",
      icon: Ticket,
      value: `৳${micRevenue._sum.amount ?? 0}`,
      note: "Confirmed payments only",
    },
    { label: "Members", href: "/admin/members", icon: Users, value: members },
    {
      label: "Event registrations",
      href: "/admin/registrations",
      icon: Ticket,
      value: registrations,
    },
    {
      label: "Board-In applications",
      href: "/admin/boardin",
      icon: UserPlus,
      value: boardIn,
    },
    { label: "CV Bank", href: "/admin/cvbank", icon: FileText, value: cvs },
    { label: "Jobs", href: "/admin/jobs", icon: Briefcase, value: jobs },
    { label: "Coupons", href: "/admin/coupons", icon: Tag, value: coupons },
    {
      label: "Affiliations",
      href: "/admin/affiliations",
      icon: Building2,
      value: companies,
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="a-title mb-0">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">Signed in as {user.email}</p>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map(({ label, href, icon: Icon, value, note }) => (
          <li key={label}>
            <Link href={href} className="a-card a-stat h-full">
              <span className="flex items-start justify-between gap-3">
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
                    {label}
                  </span>
                  <span className="mt-1 block text-3xl font-bold text-heading">
                    {value}
                  </span>
                  {note && (
                    <span className="mt-1 block text-xs text-muted">{note}</span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                >
                  <Icon size={20} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="a-card mt-8 overflow-hidden" aria-labelledby="latest-mic">
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-5">
          <h2 id="latest-mic" className="text-base font-bold">
            Latest MIC registrations
          </h2>
          <Link
            href="/admin/mic-registrations"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover"
          >
            See all <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        {latestMic.length === 0 ? (
          <p className="px-5 pb-6 text-sm text-muted">No registrations yet.</p>
        ) : (
          <ul className="divide-y divide-border border-t border-border">
            {latestMic.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/admin/mic-registrations/${r.id}`}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 hover:bg-surface-muted sm:px-5"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-heading">
                      {r.fullName}
                    </span>
                    <span className="block text-xs capitalize text-muted">
                      {r.segment} ·{" "}
                      {r.createdAt.toLocaleString("en-BD", {
                        timeZone: "Asia/Dhaka",
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="text-sm font-semibold">৳{r.amount}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        r.verified
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {r.verified ? "Confirmed" : "Pending"}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
