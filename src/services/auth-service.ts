import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User, { IUser } from "../models/user";
import { JWT_SECRET } from "../config/env";
import { hashPassword, comparePassword } from "../lib/password-hasher";
import { verify } from "node:crypto";
import { generateToken, verifyToken } from "../lib/jwt-token-manager";

export const registerUser = async ({ email, password, username }: IUser) => {
  // Check if user already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("User email already exists, please login instead!");
  }

  try {
    // create new user
    const hashedPassword = await hashPassword(password);
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
    });
    return newUser;
  } catch (error) {
    throw new Error("Error creating user: " + error.message);
  }
};

export const loginUser = async ({ email, password }: Partial<IUser>) => {
  // Find user by email
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Compare passwords
  const validPassword = await comparePassword(password, user.password);
  if (!validPassword) {
    throw new Error("Invalid email or password");
  }

  // Generate JWT token
  const token = generateToken({ payload: { id: user._id, email: user.email } });
  return { user, token };
};

export const verifyUserToken = (token: string) => {
  try {
    const decoded = verifyToken(token);
    return decoded;
  } catch (error) {
    throw new Error(
      "[Error]: An error occured in token verification" + error.message
    );
  }
};

export const changeUserPassword = async (
  userId: string,
  oldPassword: string,
  newPassword: string
) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }

  const validPassword = await bcrypt.compare(oldPassword, user.password);
  if (!validPassword) {
    throw new Error("Old password is incorrect");
  }

  const hashedNewPassword = await bcrypt.hash(newPassword, 10);
  user.password = hashedNewPassword;
  await user.save();
  return user;
};

export const resetUserPassword = async (email: string, newPassword: string) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }

  const hashedNewPassword = await bcrypt.hash(newPassword, 10);
  user.password = hashedNewPassword;
  await user.save();
  return user;
};

export const logoutUser = async (userId: string) => {
  // Invalidate token logic can be implemented here if using a token blacklist
  return true;
};
