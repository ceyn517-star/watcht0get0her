import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

type LocalFileInfo = { name: string; size: number };

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let n = bytes;
  let i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i += 1;
  }
  const digits = i === 0 ? 0 : 1;
  return `${n.toFixed(digits)} ${units[i]}`;
}

export async function GET() {
  try {
    const projectRoot = process.cwd();
    const entries = await fs.readdir(projectRoot, { withFileTypes: true });

    const candidates = entries
      .filter((e) => e.isFile())
      .map((e) => e.name)
      .filter((name) => /\.(exe|msi)$/i.test(name));

    const exes = candidates.filter((n) => n.toLowerCase().endsWith(".exe")).sort();
    const msis = candidates.filter((n) => n.toLowerCase().endsWith(".msi")).sort();

    const selectedName = exes[0] ?? msis[0] ?? null;

    let primary: LocalFileInfo | null = null;
    if (selectedName) {
      const stat = await fs.stat(path.join(projectRoot, selectedName));
      primary = { name: selectedName, size: stat.size };
    }

    return NextResponse.json({
      ok: true,
      fileCount: candidates.length,
      primaryFile: primary
        ? {
            name: primary.name,
            size: primary.size,
            sizeHuman: formatBytes(primary.size),
            downloadPath: `/api/download?name=${encodeURIComponent(primary.name)}`,
          }
        : null,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Failed to read local installer metadata.",
      },
      { status: 200 },
    );
  }
}
