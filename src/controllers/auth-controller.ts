import { Request, Response } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  changeUserPassword,
  resetUserPassword,
} from "../services/auth-service";
import { IUser } from "../models/user";

export const register = async (req: Request, res: Response) => {
  const { email, password, username }: IUser = req.body;
  try {
    const user = await registerUser({ email, password, username });
    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password }: Partial<IUser> = req.body;
  try {
    const { user, token } = await loginUser({ email, password });
    res.status(200).json({ message: "Login successful", user, token });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const logout = async (req: Request, res: Response) => {
  const token = req.headers.authorization?.split(" ")[1];
  try {
    await logoutUser(token || "");
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const changePassword = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const { oldPassword, newPassword } = req.body;
  try {
    const user = await changeUserPassword(userId, oldPassword, newPassword);
    res.status(200).json({ message: "Password changed successfully", user });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  const { email, newPassword } = req.body;
  try {
    const user = await resetUserPassword(email, newPassword);
    res.status(200).json({ message: "Password reset successfully", user });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};
