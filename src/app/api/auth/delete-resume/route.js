import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Resume from "@/models/Resume";
import User from "@/models/User";
import jwt from "jsonwebtoken";

export async function DELETE(req) {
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

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({ email: decoded.email });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const deleted = await Resume.findOneAndDelete({
      userId: user._id,
    });

    if (!deleted) {
      return NextResponse.json(
        { error: "No resume to delete" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Resume deleted successfully ✅",
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}