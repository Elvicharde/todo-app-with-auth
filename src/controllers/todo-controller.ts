import { Request, Response } from "express";
import {
  createTodo,
  updateTodo,
  getTodoById,
  getTodos,
  deleteTodo,
} from "../services/todo-service";

export const createTodoController = async (req: Request, res: Response) => {
  try {
    const todo = await createTodo(req.body);
    res.status(201).json(todo);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const getTodosController = async (req: Request, res: Response) => {
  try {
    const todos = await getTodos();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getTodoByIdController = async (req: Request, res: Response) => {
  try {
    const todo = await getTodoById(req.params.id);
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateTodoController = async (req: Request, res: Response) => {
  try {
    const todo = await updateTodo(req.params.id, req.body);
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteTodoController = async (req: Request, res: Response) => {
  try {
    const todo = await deleteTodo(req.params.id);
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
