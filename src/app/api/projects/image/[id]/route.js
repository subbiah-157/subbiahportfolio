import { connectDB } from "@/lib/db";
import Project from "@/models/Project";

export async function GET(req, context) {
  try {
    await connectDB();

    // ✅ FIX: await params
    const params = await context.params;
    const id = params.id;

    const project = await Project.findById(id);

    if (!project || !project.image?.data) {
      return new Response("Image not found", { status: 404 });
    }

    return new Response(project.image.data, {
      headers: {
        "Content-Type": project.image.contentType || "image/png",
        "Cache-Control": "public, max-age=31536000",
      },
    });
  } catch (error) {
    console.error("IMAGE ERROR:", error);
    return new Response("Server Error", { status: 500 });
  }
}