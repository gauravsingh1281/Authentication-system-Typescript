import mongoose from "mongoose";
import { compareValue, hashValue } from "../utils/bcrypt";
export interface UserDocument extends mongoose.Document {
  email: string;
  password: string;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(val: string): Promise<boolean>;
}

const userSchema = new mongoose.Schema<UserDocument>(
  {
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    verified: { type: Boolean, default: false, required: true },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function (this: UserDocument) {
  if (!this.isModified("password")) {
    return;
  }
  this.password = await hashValue(this.password);
});

userSchema.methods.comparePassword = async function (
  this: UserDocument,
  val: string
): Promise<boolean> {
  return compareValue(val, this.password);
};
const User = mongoose.model<UserDocument>("User", userSchema);
export default User;
