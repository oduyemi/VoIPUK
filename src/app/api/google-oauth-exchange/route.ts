import { NextRequest, NextResponse } from "next/server";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);

// Express backend base URL
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.linkorgvoip.com/v2/auth";

export async function POST(request: NextRequest) {
  try {
    const { credential } = await request.json();

    if (!credential) {
      return NextResponse.json({ message: "Missing Google credential token" }, { status: 400 });
    }

    // 1. Verify Google ID token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload) {
      return NextResponse.json({ message: "Invalid Google token payload" }, { status: 400 });
    }

    const email = payload.email;
    const fullName = payload.name || "";
    const providerId = payload.sub;

    // 2. Forward to Express API to handle login/signup logic
    const res = await fetch(`https://api.linkorgvoip.com/v2/auth/google-auth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // NOTE: credentials: "include" is not effective here (Next.js server context)
      body: JSON.stringify({ email, fullName, providerId }),
    });

    if (!res.ok) {
      const error = await res.json();
      return NextResponse.json(
        { message: error?.error || "Google authentication failed on backend" },
        { status: res.status }
      );
    }

    const data = await res.json();
    // If backend returns token, set cookie here
    const response = NextResponse.json(data);
    response.cookies.set("token", data.token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return response;
  } catch (error: any) {
    console.error("Google auth error:", error);
    return NextResponse.json(
      { message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
