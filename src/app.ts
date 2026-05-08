import express from "express";

import cors from "cors";

import authRoutes
   from "./routes/auth.routes";

import testRoutes
   from "./routes/test.routes";

import taskRoutes
   from "./routes/task.routes";

import habitRoutes
   from "./routes/habit.routes";



const app = express();

app.use(cors());

app.use(express.json());

app.use(
   "/api/auth",
   authRoutes
);

app.use(
   "/api/test",
   testRoutes
);

app.use(
   "/api/tasks",
   taskRoutes
);

app.use(
   "/api/habits",
   habitRoutes
);

export default app;