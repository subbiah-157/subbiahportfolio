import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    fileName: String,
    contentType: String,

    data: Buffer, // 📄 binary storage
  },
  { timestamps: true }
);

export default mongoose.models.Resume ||
  mongoose.model("Resume", resumeSchema);