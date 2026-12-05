import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const contentTypes: Record<string, string> = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };

export async function GET(_: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  if (!/^[a-f0-9-]+\.(jpg|png|webp)$/.test(filename)) return new NextResponse("Not found", { status: 404 });
  try {
    const file = await fs.readFile(path.join(process.cwd(), "data", "uploads", filename));
    return new NextResponse(file, { headers: { "Content-Type": contentTypes[path.extname(filename)], "Cache-Control": "public, max-age=31536000, immutable" } });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
