import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      required: true,
      unique: true,
      type: String,
    },
    name: {
      type: String,
      required: true,
    },
    passwordHash: {
      required: true,
      type: String,
    },
    role: {
      type: String,
      default: "buyer",
      enum: ["seller", "buyer"],
    },
    refreshToken: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const userModel = mongoose.model("users", userSchema);
export default userModel;
