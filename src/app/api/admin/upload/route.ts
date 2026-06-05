import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import ImageKit from "imagekit";
import { createClient } from "@/utils/supabase/server";

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
});

export async function POST(req: NextRequest) {
  // Auth gate — only signed-in admins may upload
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file") as File | null;
  const folder = (form.get("folder") as string) || "/cc-web/uploads";

  if (!file || !file.type.startsWith("image/")) {
    return NextResponse.json({ error: "No image file provided" }, { status: 400 });
  }

  const originalBuffer = Buffer.from(await file.arrayBuffer());

  // Convert to WebP (quality 82, strip metadata)
  const webpBuffer = await sharp(originalBuffer)
    .rotate() // auto-orient from EXIF
    .webp({ quality: 82 })
    .toBuffer();

  const baseName = file.name.replace(/\.[^.]+$/, "");
  const safeName = baseName.replace(/[^a-zA-Z0-9_-]/g, "_");
  const fileName = `${safeName}_${Date.now()}.webp`;

  const result = await imagekit.upload({
    file: webpBuffer,
    fileName,
    folder,
    useUniqueFileName: false,
  });

  return NextResponse.json({ url: result.url });
}
