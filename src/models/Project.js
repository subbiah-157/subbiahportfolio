import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: String,

    techStack: [String],

    githubUrl: String,
    liveUrl: String,

    // 📸 Image stored as binary
    image: {
      data: Buffer,
      contentType: String,
      fileName: String,
    },

    // ✅ NEW FIELD: Project Status
    status: {
      type: String,
      enum: ["completed", "ongoing", "not_started"],
      default: "not_started",
    },

    // ✅ NEW FIELD: Project Categories (Web, Mobile, Software)
    categories: {
      type: [String],
      enum: ["web", "mobile", "software"],
      default: ["web"],
    },

    // ✅ NEW FIELD: Active / Inactive
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Project ||
  mongoose.model("Project", projectSchema);