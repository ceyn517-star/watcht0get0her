import { NextResponse } from "next/server";

const RELEASE_TAG = "v1.0.0";
const REPO = "ceyn517-star/watcht0get0her";
const FILE_NAME = "Watch Player.msi";
const FILE_SIZE = 181006336;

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
  const downloadUrl = `https://github.com/${REPO}/releases/download/${RELEASE_TAG}/${encodeURIComponent(FILE_NAME)}`;

  return NextResponse.json({
    ok: true,
    fileCount: 1,
    primaryFile: {
      name: FILE_NAME,
      size: FILE_SIZE,
      sizeHuman: formatBytes(FILE_SIZE),
      downloadPath: downloadUrl,
    },
  });
}
