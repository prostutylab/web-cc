import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabase/admin";
import { isRateLimited } from "@/lib/rateLimit";
import { buildStorageName, CV_CONTENT_TYPES, detectCvKind } from "@/lib/uploads";

export async function POST(request: NextRequest) {
  try {
    if (isRateLimited(request, "boardin-upload", 5, 10 * 60 * 1000)) {
      return NextResponse.json(
        { error: "Too many uploads. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const fileName = formData.get("fileName");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File size must be less than 5MB" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Check the real content, not the client-sent MIME type.
    const kind = detectCvKind(buffer);
    if (!kind) {
      return NextResponse.json(
        { error: "Only PDF and DOC files are allowed" },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();
    const bucketName = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || "cv";

    // Stored under boardin/ so these files stay apart from the CV Bank ones.
    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(`boardin/${buildStorageName(fileName, kind)}`, buffer, {
        contentType: CV_CONTENT_TYPES[kind],
        upsert: false,
      });

    if (error) {
      console.error("Supabase upload error:", error);
      return NextResponse.json(
        { error: "Failed to upload file" },
        { status: 500 }
      );
    }

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from(bucketName).getPublicUrl(data.path);

    return NextResponse.json(
      {
        success: true,
        url: publicUrl,
        path: data.path,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to process upload" },
      { status: 500 }
    );
  }
}
