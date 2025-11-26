import express from "express";
import {
  createUser,
  generateOtp,
  loginUser,
  getUser,
} from "../controllers/UserController";
import authenticateToken from "../middlewares/authMiddleware";

const router = express.Router();

router.post("/create", createUser);

router.post("/generate-otp", generateOtp);

router.post("/login", loginUser);

router.get("/", authenticateToken, getUser);

export default router;
