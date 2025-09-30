import { type NextRequest, NextResponse } from "next/server";

export const updateSession = async (request: NextRequest) => {
  const response = NextResponse.next();

  // Skip check for public/auth routes
  const isPublicRoute =
    request.nextUrl.pathname.startsWith("/signin") ||
    request.nextUrl.pathname.startsWith("/auth") ||
    request.nextUrl.pathname.startsWith("/");

  if (isPublicRoute) return response;

  try {
    const validateRes = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/validate-session`,
      {
        method: "GET",
        credentials: "include",
        headers: {
          Cookie: request.headers.get("cookie") || "",
        },
      }
    );

    if (validateRes.status !== 200) {
      const url = request.nextUrl.clone();
      url.pathname = "/auth/error";
      return NextResponse.redirect(url);
    }

    return response;
  } catch (error) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/error";
    return NextResponse.redirect(url);
  }
};
