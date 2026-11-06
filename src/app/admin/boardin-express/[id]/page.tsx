import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import prisma from "@/lib/prisma";
import { requireAdminPage } from "@/lib/adminAuth";
import {
  BOARDIN_EXPRESS_CLUSTERS,
  SWIPE_CARDS,
} from "@/content/boardInExpress";
import { cardPoints, readScores, type Zone } from "@/lib/boardInExpressScoring";
import { ticketNumber } from "@/lib/boardInExpressEmail";

export const dynamic = "force-dynamic";

const ZONE: Record<Zone, { label: string; badge: string; bar: string }> = {
  match: {
    label: "Match: shortlist",
    badge: "bg-green-100 text-green-800",
    bar: "bg-green-600",
  },
  maybe: {
    label: "Maybe: review / interview",
    badge: "bg-yellow-100 text-yellow-800",
    bar: "bg-yellow-500",
  },
  pass: { label: "Pass", badge: "bg-red-100 text-red-800", bar: "bg-red-500" },
};

const fmt = (d: Date) => d.toLocaleString("en-BD", { timeZone: "Asia/Dhaka" });

function Item({
  label,
  children,
  wide,
}: {
  label: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={`border-b border-gray-100 pb-4 ${wide ? "md:col-span-2" : ""}`}
    >
      <dt className="mb-1 text-sm font-medium text-gray-500">{label}</dt>
      <dd className="break-words text-base text-gray-900">{children}</dd>
    </div>
  );
}

function ExtLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 break-all text-primary hover:text-primary-hover"
    >
      {href} <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}

export default async function BoardInExpressDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminPage();
  const { id } = await params;
  const r = await prisma.boardInExpressRegistration.findUnique({
    where: { id },
  });
  if (!r) notFound();

  const scores = readScores(r.scores);
  const answers = (r.answers ?? {}) as Record<string, string>;
  const preferredId = BOARDIN_EXPRESS_CLUSTERS.find(
    (c) => c.name === r.preferredCluster,
  )?.id;

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/boardin-express"
          className="mb-2 inline-block text-sm font-medium text-primary hover:text-primary-hover"
        >
          ← Back to Board-In: Express
        </Link>
        <h1 className="a-title">{r.fullName}</h1>
        <p className="text-sm text-gray-500">
          Ticket <span className="font-mono">{ticketNumber(r.id)}</span> ·
          registered {fmt(r.createdAt)} · confirmation email{" "}
          {r.emailSentAt ? `sent ${fmt(r.emailSentAt)}` : "not sent"}
        </p>
      </div>

      {/* Scores */}
      <section
        className="a-card mb-6 p-5 sm:p-6"
        aria-labelledby="scores-title"
      >
        <h2
          id="scores-title"
          className="mb-1 text-lg font-semibold text-gray-900"
        >
          Assessment scores
        </h2>
        <p className="mb-5 text-sm text-gray-500">
          Hidden from the applicant. Match 75%+ · Maybe 50–74% · Pass below 50%.
          Suggested to the applicant:{" "}
          <strong className="text-gray-800">
            {r.suggestedClusters.join(", ") || "-"}
          </strong>
        </p>
        {scores ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {BOARDIN_EXPRESS_CLUSTERS.map((c) => {
              const s = scores[c.id];
              const z = ZONE[s.zone];
              return (
                <li
                  key={c.id}
                  className={`rounded-lg border p-4 ${c.id === preferredId ? "border-primary ring-1 ring-primary" : "border-gray-200"}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-gray-900">
                      {c.name}
                    </p>
                    {c.id === preferredId && (
                      <span className="shrink-0 rounded bg-primary px-2 py-0.5 text-xs font-semibold text-white">
                        Preferred
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-gray-900">
                      {s.score}
                    </span>
                    <span className="text-sm text-gray-500">
                      / {s.max} · {s.percent}%
                    </span>
                    <span
                      className={`ml-auto rounded px-2 py-0.5 text-xs font-semibold ${z.badge}`}
                    >
                      {z.label}
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full ${z.bar}`}
                      style={{ width: `${s.percent}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sm text-gray-500">No scores stored.</p>
        )}
      </section>

      {/* Details */}
      <section
        className="a-card mb-6 overflow-hidden"
        aria-labelledby="details-title"
      >
        <div className="border-b border-gray-200 bg-gray-50 px-5 py-3.5">
          <h2
            id="details-title"
            className="text-lg font-semibold text-gray-900"
          >
            Application
          </h2>
        </div>
        <dl className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
          <Item label="Full name">{r.fullName}</Item>
          <Item label="Student ID">{r.studentId}</Item>
          <Item label="Email">{r.email}</Item>
          <Item label="Phone">{r.phone}</Item>
          <Item label="Batch">{r.batch}</Item>
          <Item label="Department">{r.department}</Item>
          <Item label="Preferred cluster" wide>
            {r.preferredCluster}
          </Item>
          <Item label="CV">
            <ExtLink href={r.cvUrl} />
          </Item>
          <Item label="Portfolio / GitHub">
            {r.portfolioUrl ? <ExtLink href={r.portfolioUrl} /> : "-"}
          </Item>
          <Item label="LinkedIn">
            {r.linkedinUrl ? <ExtLink href={r.linkedinUrl} /> : "-"}
          </Item>
          <Item label="Skills">
            {r.skills
              .filter((s) => s !== "Other")
              .concat(r.otherSkill ? [`Other: ${r.otherSkill}`] : [])
              .join(", ") || "-"}
          </Item>
          <Item label="A fact about them" wide>
            <div className="whitespace-pre-wrap rounded-lg bg-gray-50 p-3">
              {r.fact}
            </div>
          </Item>
        </dl>
      </section>

      {/* Every swipe */}
      <section
        className="a-card overflow-hidden"
        aria-labelledby="answers-title"
      >
        <div className="border-b border-gray-200 bg-gray-50 px-5 py-3.5">
          <h2
            id="answers-title"
            className="text-lg font-semibold text-gray-900"
          >
            Swipe answers
          </h2>
        </div>
        <div className="space-y-6 p-5 sm:p-6">
          {BOARDIN_EXPRESS_CLUSTERS.map((c) => (
            <div key={c.id}>
              <h3 className="mb-2 text-sm font-semibold text-gray-900">
                {c.name}
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase text-gray-500">
                      <th className="py-2 pr-4 font-medium">Card</th>
                      <th className="py-2 pr-4 font-medium">Swiped</th>
                      <th className="py-2 font-medium">Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {SWIPE_CARDS.filter(
                      (card) => cardPoints(card.id)?.cluster === c.id,
                    ).map((card) => {
                      const p = cardPoints(card.id)!;
                      const swipe = answers[card.id];
                      const pts =
                        swipe === "right"
                          ? p.right
                          : swipe === "left"
                            ? p.left
                            : null;
                      const choice =
                        card.left && card.right
                          ? swipe === "right"
                            ? card.right
                            : swipe === "left"
                              ? card.left
                              : null
                          : swipe === "right"
                            ? "This is me"
                            : swipe === "left"
                              ? "Not me"
                              : null;
                      return (
                        <tr key={card.id}>
                          <td className="py-2 pr-4 text-gray-800">
                            {card.text}
                            {card.left && card.right && (
                              <span className="text-gray-500">
                                {" "}
                                ({card.left} / {card.right})
                              </span>
                            )}
                          </td>
                          <td className="whitespace-nowrap py-2 pr-4 text-gray-700">
                            {swipe
                              ? `${swipe === "right" ? "→" : "←"} ${choice}`
                              : "-"}
                          </td>
                          <td
                            className={`whitespace-nowrap py-2 font-semibold ${pts === null ? "text-gray-400" : pts > 0 ? "text-green-700" : pts < 0 ? "text-red-700" : "text-gray-600"}`}
                          >
                            {pts === null ? "-" : pts > 0 ? `+${pts}` : pts}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
