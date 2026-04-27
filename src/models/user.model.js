import { Schema, model } from "mongoose";

const userSchema = new Schema({
       email: { type: String, unique: true },
  password: { type: String },
  role: {
    type: String,
    enum: ["user", "admin", "premium"],
    default: "user",
  },
});


export default model("User", UserSchema);