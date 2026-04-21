import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Resume from "@/models/Resume";

export async function GET(req) {
  try {
    await connectDB();

    const token = req.cookies.get("token")?.value;

    // ❌ No token
    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 }
      );
    }

    // 🔍 Find user
    const user = await User.findOne({
      email: decoded.email,
    }).lean(); // ✅ performance

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // 📄 Check resume
    const resume = await Resume.findOne({
      userId: user._id,
    }).select("_id"); // ✅ lightweight

    return NextResponse.json({
      user: {
        _id: user._id,
        // ✅ fallback chain (IMPORTANT FIX)
        name:
          user.name ||
          decoded.name ||
          user.email.split("@")[0],

        email: user.email,

        hasResume: !!resume,
      },
    });
  } catch (error) {
    console.error("ME API ERROR:", error);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}