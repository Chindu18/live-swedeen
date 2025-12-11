// models/Account.js
import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
  {
    uid: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    fullName: { type: String },
    loginMethod: { type: String, enum: ["email", "google"], default: "email" },
  },
  { timestamps: true }
);

export default mongoose.model("Account", accountSchema);
