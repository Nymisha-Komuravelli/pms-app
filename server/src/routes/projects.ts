import express from "express";
import { addProject, getAllProjects } from "../controllers/ProjectController";
import authenticateToken from "../middlewares/authMiddleware";

const router = express.Router();

router.post("/add", authenticateToken, addProject);
router.get("/", authenticateToken, getAllProjects);

export default router;
