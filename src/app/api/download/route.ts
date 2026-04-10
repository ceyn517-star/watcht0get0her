import { NextRequest, NextResponse } from "next/server";

const RELEASE_TAG = "v1.0.0";
const REPO = "ceyn517-star/watcht0get0her";

export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get("name") ?? "";
  if (!name) {
    return NextResponse.json({ ok: false, message: "Missing file name." }, { status: 400 });
  }

  const downloadUrl = `https://github.com/${REPO}/releases/download/${RELEASE_TAG}/${encodeURIComponent(name)}`;
  return NextResponse.redirect(downloadUrl);
}
