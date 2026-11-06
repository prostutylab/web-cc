import { after, NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { createAdminClient } from "@/utils/supabase/admin";
import { isRateLimited } from "@/lib/rateLimit";
import { buildStorageName, detectCvKind } from "@/lib/uploads";
import {
  BOARDIN_EXPRESS_REGISTRATION_OPEN,
  CV_MAX_BYTES,
  clusterName,
} from "@/content/boardInExpress";
import {
  isClusterId,
  normalizeUrl,
  validateBaggage,
  validateTicket,
} from "@/lib/boardInExpress";
import {
  parseAnswers,
  scoreAnswers,
  suggestClusters,
} from "@/lib/boardInExpressScoring";
import {
  sendBoardInExpressEmail,
  ticketNumber,
} from "@/lib/boardInExpressEmail";

const str = (v: unknown) => (typeof v === "string" ? v : "");

// One multipart request: field "data" (JSON) + field "cv" (PDF, max 1 MB).
// Everything is checked before the CV is stored, so bad requests leave no files.
export async function POST(request: NextRequest) {
  if (!BOARDIN_EXPRESS_REGISTRATION_OPEN) {
    return NextResponse.json(
      { error: "Registration for Board-In: Express has closed." },
      { status: 403 }
    );
  }
  if (isRateLimited(request, "bx-register", 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let form: FormData;
  let data: Record<string, unknown>;
  try {
    form = await request.formData();
    data = JSON.parse(str(form.get("data")));
    if (!data || typeof data !== "object") throw new Error("bad data");
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const ticket = {
    fullName: str(data.fullName).trim().replace(/\s+/g, " "),
    studentId: str(data.studentId).trim(),
    email: str(data.email).trim().toLowerCase(),
    phone: str(data.phone).replace(/[\s-]/g, ""),
    batch: str(data.batch),
    department: str(data.department),
  };
  const skills = Array.isArray(data.skills)
    ? [...new Set(data.skills.filter((s): s is string => typeof s === "string"))]
    : [];
  const baggage = {
    portfolioUrl: str(data.portfolioUrl),
    skills,
    otherSkill: str(data.otherSkill).trim(),
    linkedinUrl: str(data.linkedinUrl),
    fact: str(data.fact).trim(),
    password: str(data.password),
  };

  const errors = { ...validateTicket(ticket), ...validateBaggage(baggage) };
  const answers = parseAnswers(data.answers);
  if (!answers) errors.answers = "Please answer every card.";
  if (!isClusterId(data.preferredCluster))
    errors.preferredCluster = "Choose your preferred cluster.";

  const cv = form.get("cv");
  if (!(cv instanceof File) || cv.size === 0) errors.cv = "Upload your CV (PDF).";
  else if (cv.size > CV_MAX_BYTES) errors.cv = "Your CV must be smaller than 1 MB.";

  if (Object.keys(errors).length > 0 || !answers || !(cv instanceof File)) {
    return NextResponse.json(
      { error: "Please fix the highlighted fields.", fields: errors },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await cv.arrayBuffer());
  if (detectCvKind(buffer) !== "pdf") {
    return NextResponse.json(
      { error: "Your CV must be a PDF file.", fields: { cv: "Only PDF files are allowed." } },
      { status: 400 }
    );
  }

  try {
    const existing = await prisma.boardInExpressRegistration.findFirst({
      where: { OR: [{ email: ticket.email }, { studentId: ticket.studentId }] },
      select: { email: true },
    });
    if (existing) {
      const field = existing.email === ticket.email ? "email" : "studentId";
      return NextResponse.json(
        {
          error: "You have already registered with this email or student ID.",
          fields: { [field]: "Already registered." },
        },
        { status: 409 }
      );
    }

    const supabase = createAdminClient();
    const bucket = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || "cv";
    const { data: stored, error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(
        `boardin-express/${buildStorageName(ticket.studentId, "pdf")}`,
        buffer,
        { contentType: "application/pdf", upsert: false }
      );
    if (uploadError || !stored) {
      console.error("Board-In Express CV upload failed:", uploadError);
      return NextResponse.json(
        { error: "Could not upload your CV. Please try again." },
        { status: 500 }
      );
    }
    const cvUrl = supabase.storage.from(bucket).getPublicUrl(stored.path).data.publicUrl;

    const scores = scoreAnswers(answers);
    const preferredCluster = clusterName(str(data.preferredCluster));

    let registration;
    try {
      registration = await prisma.boardInExpressRegistration.create({
        data: {
          ...ticket,
          answers,
          scores: scores as unknown as object,
          suggestedClusters: suggestClusters(scores).map(clusterName),
          preferredCluster,
          cvUrl,
          portfolioUrl: normalizeUrl(baggage.portfolioUrl),
          skills,
          otherSkill: skills.includes("Other") ? baggage.otherSkill : null,
          linkedinUrl: normalizeUrl(baggage.linkedinUrl),
          fact: baggage.fact,
        },
        select: { id: true },
      });
    } catch (err) {
      // Remove the stored CV so a failed save leaves nothing behind.
      await supabase.storage.from(bucket).remove([stored.path]).catch(() => {});
      if ((err as { code?: string }).code === "P2002") {
        return NextResponse.json(
          { error: "You have already registered with this email or student ID." },
          { status: 409 }
        );
      }
      throw err;
    }

    // Send the confirmation after the response so the applicant is not kept
    // waiting on Gmail. A failed email does not undo the registration;
    // emailSentAt stays empty and the admin page shows it.
    const id = registration.id;
    after(async () => {
      try {
        await sendBoardInExpressEmail({
          to: ticket.email,
          fullName: ticket.fullName,
          id,
          preferredCluster,
        });
        await prisma.boardInExpressRegistration.update({
          where: { id },
          data: { emailSentAt: new Date() },
        });
      } catch (err) {
        console.error("Board-In Express confirmation email failed:", err);
      }
    });

    return NextResponse.json(
      {
        success: true,
        ticket: ticketNumber(id),
        fullName: ticket.fullName,
        preferredCluster,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Board-In Express registration error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
