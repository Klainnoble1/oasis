import { NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabase";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json()) as { email?: string };
  const email = body.email?.trim().toLowerCase();

  if (!email || !emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }

  const { error } = await createSupabaseAdmin()
    .from("newsletter_subscribers")
    .upsert({
    email,
    subscribed_at: new Date().toISOString(),
  }, { onConflict: "email" });
  if (error) {
    return NextResponse.json(
      { error: "Newsletter signup is temporarily unavailable." },
      { status: 503 },
    );
  }
  return NextResponse.json({ message: "You are on the list." }, { status: 201 });
}
