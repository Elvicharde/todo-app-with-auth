import { Router } from "express";
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controllers/user-controller";

const router = Router();

// Example route to get all users
router.route("/").get(getUsers);

// Example route to get a specific user by ID
router.route("/:id").get(getUser).put(updateUser).delete(deleteUser);

export default router;
