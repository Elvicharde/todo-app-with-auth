import User, { IUser } from "../models/user";

export const getUserById = async (userId: string): Promise<IUser | null> => {
  const user = await User.findById(userId).select("-password");
  return user;
};

export const updateUserById = async (
  userId: string,
  updateData: Partial<IUser>
): Promise<IUser | null> => {
  const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
  }).select("-password");
  return updatedUser;
};

export const deleteUserById = async (userId: string): Promise<IUser | null> => {
  const deletedUser = await User.findByIdAndDelete(userId).select("-password");
  return deletedUser;
};

export const getAllUsers = async (): Promise<IUser[]> => {
  const users = await User.find().select("-password");
  return users;
};
