import {
  JWT_REFRESH_SECRET_KEY,
  JWT_SECRET_KEY,
} from "../constants/env.constants";
import VerificationCodeType from "../constants/verificationCodeTypes.constants";
import SessionModel from "../models/session.model";
import User from "../models/user.model";
import VerificationCodeModel from "../models/verificationCode.model";
import { oneYearFromNow } from "../utils/date";
import jwt from "jsonwebtoken";

export type CreateAccountParams = {
  email: string;
  password: string;
  userAgent?: string;
};
export const createAccount = async (data: CreateAccountParams) => {
  const isUserExists = await User.exists({ email: data.email });
  if (isUserExists) throw new Error("User already exists");
  const user = await User.create({
    email: data.email,
    password: data.password,
  });

  // send verification code
  const verificationCode = await VerificationCodeModel.create({
    userId: user._id,
    type: VerificationCodeType.EmailVerification,
    expiresAt: oneYearFromNow(),
  });

  // create session
  const session = await SessionModel.create({
    userId: user._id,
    userAgent: data.userAgent,
  });

  // sign access and refresh token
  const refreshToken = jwt.sign(
    {
      sessionId: session._id,
    },
    JWT_REFRESH_SECRET_KEY,
    {
      audience: ["user"],
      expiresIn: "30d",
    }
  );
  const accessToken = jwt.sign(
    {
      userId: user._id,
      sessionId: session._id,
    },
    JWT_SECRET_KEY,
    {
      audience: ["user"],
      expiresIn: "15m",
    }
  );

  return {
    user,
    accessToken,
    refreshToken,
  };
};
