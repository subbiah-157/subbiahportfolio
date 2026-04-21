import { connectDB } from "@/lib/db";
import Project from "@/models/Project";
import { NextResponse } from "next/server";

// ✅ GET ALL PROJECTS
export async function GET() {
  try {
    await connectDB();

    const projects = await Project.find().sort({ createdAt: 1 });

    return NextResponse.json(projects || []);
  } catch (error) {
    console.error("GET ERROR:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

// ✅ CREATE PROJECT
export async function POST(req) {
  try {
    await connectDB();

    const formData = await req.formData();

    const file = formData.get("image");
    const userId = formData.get("userId");

    // 🔴 VALIDATION (FIX YOUR ERROR)
    if (!userId || userId === "undefined") {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    if (!file) {
      return NextResponse.json(
        { error: "Image required" },
        { status: 400 }
      );
    }

    // 📸 Convert image → buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // ✅ Parse tech stack
    let techStack = [];
    const tech = formData.get("techStack");
    if (tech) {
      techStack = tech.split(",").map((t) => t.trim());
    }

    // ✅ Status & Active & Categories
    const status = formData.get("status") || "not_started";
    const isActive = formData.get("isActive") === "false" ? false : true;
    
    let categories = ["web"];
    const cat = formData.get("categories");
    if (cat) {
      categories = cat.split(",").map((c) => c.trim().toLowerCase());
    }

    const project = await Project.create({
      title: formData.get("title"),
      description: formData.get("description"),
      techStack,
      githubUrl: formData.get("githubUrl"),
      liveUrl: formData.get("liveUrl"),
      userId,

      status,
      isActive,
      categories,

      image: {
        data: buffer,
        contentType: file.type,
        fileName: file.name,
      },
    });

    return NextResponse.json({
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    console.error("POST ERROR:", error);

    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}