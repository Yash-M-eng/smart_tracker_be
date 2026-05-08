import express from "express";

import cors from "cors";

import authRoutes
   from "./routes/auth.routes";

import taskRoutes
   from "./routes/task.routes";

import habitRoutes
   from "./routes/habit.routes";

import syncRoutes
from "./routes/sync.routes";

import userRoutes
from "./routes/user.routes";

const app = express();

app.use(cors());

app.use(express.json());

app.use(
   "/api/auth",
   authRoutes
);


app.use(
   "/api/tasks",
   taskRoutes
);

app.use(
   "/api/habits",
   habitRoutes
);

app.use(
   "/api/sync",
   syncRoutes
);

app.use(
   "/api/users",
   userRoutes
);

export default app;