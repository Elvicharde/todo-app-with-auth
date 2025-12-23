import dotenv from "dotenv";
dotenv.config();

const env = {
  JWT_SECRET: process.env.JWT_SECRET || "default_secret_key",
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/todo-app",
  PORT: process.env.PORT || 3000,
};

export const { JWT_SECRET, MONGODB_URI, PORT } = env;
export default env;
