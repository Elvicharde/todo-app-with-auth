import { Request, Response } from "express";
import {
  deleteUserById,
  getAllUsers,
  getUserById,
  updateUserById,
} from "../services/user-service";

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  // Logic to get all users
  const users = await getAllUsers();
  res.json(users);
};

export const getUser = async (req: Request, res: Response): Promise<void> => {
  const userId = req.params.id;
  const user = await getUserById(userId);
  if (user) {
    res.json(user);
  } else {
    res.status(404).send("User not found");
  }
};

export const updateUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  const userId = req.params.id;
  const updateData = req.body;
  const updatedUser = await updateUserById(userId, updateData);
  if (updatedUser) {
    res.json(updatedUser);
  } else {
    res.status(404).send("User not found");
  }
};

export const deleteUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  const userId = req.params.id;
  const deletedUser = await deleteUserById(userId);
  if (deletedUser) {
    res.json(deletedUser);
  } else {
    res.status(404).send("User not found");
  }
};
