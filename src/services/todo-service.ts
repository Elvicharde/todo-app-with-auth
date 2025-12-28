import Todo, { ITodo } from "../models/todo";

export const createTodo = async (data: ITodo): Promise<ITodo> => {
  try {
    const todo = await Todo.create(data);
    return todo;
  } catch (error) {
    throw new Error("Error creating todo");
  }
};

export const getAllTodos = async ({
  userId,
}: {
  userId: string;
}): Promise<ITodo[]> => {
  try {
    const todos = await Todo.find({ userId });
    return todos;
  } catch (error) {
    throw new Error("Error fetching todos");
  }
};

export const getTodoById = async ({
  userId,
  id,
}: {
  userId: string;
  id: string;
}): Promise<ITodo | null> => {
  try {
    const todo = await Todo.findOne({ _id: id, userId });
    return todo;
  } catch (error) {
    throw new Error("Error fetching todo");
  }
};

export const updateTodoById = async ({
  userId,
  id,
  data,
}: {
  userId: string;
  id: string;
  data: Partial<ITodo>;
}) => {
  try {
    const todo = await Todo.findOneAndUpdate({ _id: id, userId }, data, {
      new: true,
    });
    return todo;
  } catch (error) {
    throw new Error("Error updating todo");
  }
};

export const deleteTodoById = async ({
  userId,
  id,
}: {
  userId: string;
  id: string;
}) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: id, userId });
    return todo;
  } catch (error) {
    throw new Error("Error deleting todo");
  }
};
