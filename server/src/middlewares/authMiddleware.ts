import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import User from "../models/User";

interface MyJwtPayload extends JwtPayload {
  userId: string;
  email: string;
}

const authenticateToken = async (
  req: any,
  res: Response,
  next: NextFunction
) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decodedUser = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as MyJwtPayload;

    if (!decodedUser.email) {
      res.status(401).json({ message: "Invalid token payload" });
    }

    const user = await User.findOne({ _id: decodedUser.userId });
    if (user) {
      req.user = user;
      next();
    }
  } catch (err) {
    console.log(err);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
export default authenticateToken;
