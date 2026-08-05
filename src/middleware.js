import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;

  // ❌ No token → redirect to login page
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

// 🎯 Protect only dashboard
export const config = {
  matcher: ["/dashboard/:path*"],
};
