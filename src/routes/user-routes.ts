import { Router } from "express";
import {
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controllers/user-controller";

const router = Router();

// Example route to get all users
router.route("/").get(getAllUsers);

// Example route to get a specific user by ID
router.route("/:id").get(getUser).put(updateUser).delete(deleteUser);

export default router;
