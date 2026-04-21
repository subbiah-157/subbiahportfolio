import { NextResponse } from "next/server";
import otpStore from "@/lib/otpStore";
import jwt from "jsonwebtoken";

export async function POST(req) {
  const { email: rawEmail, otp } = await req.json();
  const email = rawEmail.trim().toLowerCase();

  const record = otpStore.get(email);

  if (!record) {
    return NextResponse.json({ error: "OTP not found" }, { status: 400 });
  }

  if (Date.now() > record.expires) {
    otpStore.delete(email);
    return NextResponse.json({ error: "OTP expired" }, { status: 400 });
  }

  if (record.otp !== otp) {
    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
  }

  otpStore.delete(email);

  const token = jwt.sign({ email }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  const res = NextResponse.json({ message: "Login success" });

  // ✅ THIS IS THE KEY FIX
  res.cookies.set("token", token, {
    httpOnly: true,
    secure: false, // true in production
    sameSite: "lax",
  });

  return res;
}