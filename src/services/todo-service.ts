import Todo, { ITodo } from "../models/todo";

export const createTodo = async (data: ITodo) => {
  const todo = await Todo.create(data);
  return todo;
};

export const getTodos = async () => {
  return await Todo.find();
};

export const getTodoById = async (id: string) => {
  return await Todo.findById(id);
};

export const updateTodo = async (id: string, data: Partial<ITodo>) => {
  return await Todo.findByIdAndUpdate(id, data, { new: true });
};

export const deleteTodo = async (id: string) => {
  return await Todo.findByIdAndDelete(id);
};
