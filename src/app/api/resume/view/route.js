import { connectDB } from "@/lib/db";
import Resume from "@/models/Resume";

export async function GET() {
  try {
    await connectDB();

    // 👉 Get latest resume (or you can filter later)
    const resume = await Resume.findOne().sort({ createdAt: -1 });

    if (!resume) {
      return new Response("No resume found", { status: 404 });
    }

    return new Response(resume.data, {
      headers: {
        "Content-Type": resume.contentType,
        "Content-Disposition": `inline; filename="${resume.fileName}"`,
      },
    });
  } catch (err) {
    console.error(err);
    return new Response("Server error", { status: 500 });
  }
}