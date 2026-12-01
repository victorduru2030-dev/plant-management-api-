import { Schema } from "mongoose";
import { User } from "../../types";

export const userSchema: Schema<User> = new Schema<User>(
  {
    name: {
      type: String,
      required: [true, "Please provide your name"],
    },
    email: {
      type: String,
      required: [true, "Please provide the email"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Please provide the password"],
    },
  },
  { timestamps: true }
);