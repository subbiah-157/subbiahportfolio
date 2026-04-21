import { connectDB } from "@/lib/db";
import Project from "@/models/Project";
import { NextResponse } from "next/server";

// ✅ GET SINGLE PROJECT
export async function GET(req, context) {
  try {
    await connectDB();

    const params = await context.params;
    const id = params.id;

    const project = await Project.findById(id);

    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json(
      { error: "Error fetching project" },
      { status: 500 }
    );
  }
}

// ✅ UPDATE PROJECT (TEXT + OPTIONAL IMAGE)
export async function PUT(req, context) {
  try {
    await connectDB();

    const params = await context.params;
    const id = params.id;

    const contentType = req.headers.get("content-type") || "";

    let updateData = {};

    // ✅ CASE 1: JSON (no image)
    if (contentType.includes("application/json")) {
      const body = await req.json();

      updateData = {
        ...body,
        techStack: body.techStack || [],
        categories: body.categories || ["web"],
      };
    }

    // ✅ CASE 2: FORM DATA (with image)
    else {
      const formData = await req.formData();

      const file = formData.get("image");

      // 📸 Update image if provided
      if (file && file.size > 0) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        updateData.image = {
          data: buffer,
          contentType: file.type,
          fileName: file.name,
        };
      }

      // 🔧 Fields
      updateData.title = formData.get("title");
      updateData.description = formData.get("description");
      updateData.githubUrl = formData.get("githubUrl");
      updateData.liveUrl = formData.get("liveUrl");
      updateData.status = formData.get("status");
      updateData.isActive =
        formData.get("isActive") === "false" ? false : true;

      // 🧠 Tech stack
      const tech = formData.get("techStack");
      updateData.techStack = tech
        ? tech.split(",").map((t) => t.trim())
        : [];

      // 🏷️ Categories
      const cat = formData.get("categories");
      updateData.categories = cat
        ? cat.split(",").map((c) => c.trim().toLowerCase())
        : ["web"];
    }

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!updatedProject) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Project updated successfully",
      project: updatedProject,
    });
  } catch (error) {
    console.error("UPDATE ERROR:", error);

    return NextResponse.json(
      { error: "Update failed" },
      { status: 500 }
    );
  }
}

// ✅ DELETE PROJECT
export async function DELETE(req, context) {
  try {
    await connectDB();

    const params = await context.params;
    const id = params.id;

    await Project.findByIdAndDelete(id);

    return NextResponse.json({
      message: "Deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}