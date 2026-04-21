import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const userSchema = new mongoose.Schema({
  name: String, // ✅ added
  email: String,
  password: String,
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const name = ""; // ✅ added
  const email = "";
  const password = await bcrypt.hash("", 10);

  const exists = await User.findOne({ email });

  if (!exists) {
    await User.create({ name, email, password }); // ✅ include name
    console.log("User created ✅");
  } else {
    console.log("User already exists");
  }

  process.exit();
};

seed();