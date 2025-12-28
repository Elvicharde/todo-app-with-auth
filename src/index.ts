import express from "express";
import type { Express, Request, Response } from "express";
import morgan from "morgan";

// importing routes
import userRoutes from "./routes/user-routes";
import authRoutes from "./routes/auth-routes";
import todoRoutes from "./routes/todo-routes";
import connectDB from "./config/connect-db";

// importing environment variables
import { PORT, MONGODB_URI } from "./config/env";
import { authMiddleware } from "./middlewares/auth-middleware";

// setting up express app
const app: Express = express();
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", authMiddleware, userRoutes);
app.use("/api/v1/todos", authMiddleware, todoRoutes);

// default route
app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to the Todo App with Authentication API");
});

// not found route
app.use((req: Request, res: Response) => {
  res.status(404).send("Route not found");
});

// starting the server

const startServer = async () => {
  try {
    await connectDB(MONGODB_URI);
    app.listen(PORT, () => {
      console.log(
        `[Server started]: Listening on http://localhost:${PORT || 3000}...\n`
      );
    });
  } catch (error) {
    console.error(
      "[Server error]: Server initialization failed!\n",
      error.message
    );
    process.exit(1);
  }
};

startServer();
