import { Application } from "express";
import userRouter from "./routes/user";
import projectRouter from "./routes/projects";

const apiRouter = (app: Application) => {
  app.use("/api/user", userRouter);
  app.use("/api/projects", projectRouter);
};

export default apiRouter;
