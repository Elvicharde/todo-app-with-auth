import {
  login,
  register,
  logout,
  changePassword,
  resetPassword,
} from "../controllers/auth-controller";

import { Router } from "express";

const router = Router();

// Route for user registration
router.post("/register", register);
// Route for user login
router.post("/login", login);
// Route for user logout
router.post("/logout", logout);
// Route for changing password
router.post("/change-password", changePassword);
// Route for resetting password
router.post("/reset-password", resetPassword);

export default router;
