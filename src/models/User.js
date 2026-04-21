import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true }, 
  email: { type: String, unique: true, lowercase: true, trim: true },
  password: { type: String },
});

export default mongoose.models.User || mongoose.model("User", userSchema);