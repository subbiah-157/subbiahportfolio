import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;

  // ❌ No token → redirect
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    // ✅ Verify token
    jwt.verify(token, process.env.JWT_SECRET);
    return NextResponse.next();
  } catch (err) {
    // ❌ Invalid token
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

// 🎯 Protect only dashboard (can add more later)
export const config = {
  matcher: ["/dashboard"],
};