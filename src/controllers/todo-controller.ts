import { Request, Response } from "express";
import {
  createTodo,
  updateTodoById as updateTodo,
  getTodoById,
  getAllTodos as getTodos,
  deleteTodoById as deleteTodo,
} from "../services/todo-service";
import { ITokenDecoded } from "../lib/jwt-token-manager";

interface ITodoRequest extends Request {
  user?: ITokenDecoded;
  body: {
    title: string;
    description?: string;
    completed: boolean;
    dueDate?: Date;
    userId?: string;
  };
}

export const createTodoController = async (
  req: ITodoRequest,
  res: Response
) => {
  try {
    const todo = await createTodo({ ...req.body, userId: req.user.id });
    res.status(201).json(todo);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const getTodosController = async (req: ITodoRequest, res: Response) => {
  try {
    const todos = await getTodos({ userId: req.user.id });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getTodoByIdController = async (
  req: ITodoRequest,
  res: Response
) => {
  try {
    const todo = await getTodoById({
      userId: req.user.id,
      id: req.params.id,
    });
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateTodoController = async (
  req: ITodoRequest,
  res: Response
) => {
  try {
    const todo = await updateTodo({
      userId: req.user.id,
      id: req.params.id,
      data: req.body,
    });
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteTodoController = async (
  req: ITodoRequest,
  res: Response
) => {
  try {
    const todo = await deleteTodo({
      userId: req.user.id,
      id: req.params.id,
    });
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
