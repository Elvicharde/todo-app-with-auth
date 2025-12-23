import Router from "express";
import {
  createTodoController,
  getTodosController,
  getTodoByIdController,
  updateTodoController,
  deleteTodoController,
} from "../controllers/todo-controller";

const router = Router();

// Create a new todo or get all todos
router.route("/").get(getTodosController).post(createTodoController);

// Get a single todo by ID
router
  .route("/:id")
  .get(getTodoByIdController)
  .put(updateTodoController)
  .delete(deleteTodoController);

export default router;
