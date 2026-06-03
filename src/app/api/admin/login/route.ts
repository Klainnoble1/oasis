import { NextResponse } from "next/server";
import {
  adminCookieName,
  createAdminToken,
  validateAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = (await request.json()) as { username?: string; password?: string };
  if (
    !validateAdminCredentials(body.username ?? "", body.password ?? "")
  ) {
    return NextResponse.json(
      { error: "Invalid admin credentials." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ message: "Signed in." });
  response.cookies.set(adminCookieName, createAdminToken(), {
    httpOnly: true,
    maxAge: 60 * 60 * 12,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return response;
}
