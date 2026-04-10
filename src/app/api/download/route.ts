import fs from "node:fs/promises";
import path from "node:path";

import { NextRequest, NextResponse } from "next/server";

function isAllowedFileName(name: string): boolean {
  if (!name) return false;
  if (name.includes("..") || name.includes("/") || name.includes("\\")) return false;
  return /\.(exe|msi)$/i.test(name);
}

function contentTypeFor(name: string): string {
  const lower = name.toLowerCase();
  if (lower.endsWith(".exe")) return "application/vnd.microsoft.portable-executable";
  if (lower.endsWith(".msi")) return "application/x-msi";
  return "application/octet-stream";
}

export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get("name") ?? "";

  if (!isAllowedFileName(name)) {
    return NextResponse.json({ ok: false, message: "Invalid file name." }, { status: 400 });
  }

  const projectRoot = process.cwd();
  const filePath = path.join(projectRoot, name);

  try {
    const stat = await fs.stat(filePath);
    if (!stat.isFile()) {
      return NextResponse.json({ ok: false, message: "File not found." }, { status: 404 });
    }

    const buf = await fs.readFile(filePath);

    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": contentTypeFor(name),
        "Content-Disposition": `attachment; filename="${encodeURIComponent(name)}"`,
        "Content-Length": String(buf.byteLength),
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ ok: false, message: "File not found." }, { status: 404 });
  }
}
