import { Request, Response } from "express";
import User from "../models/User";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";

const createUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required" });
  }
  const user = await User.findOne({ email });
  if (user) {
    return res.status(400).json({ message: "User already exists" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({ name, email, password: hashedPassword });
  return res.status(200).json({ message: "User created", user: newUser });
};

const generateOtp = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "User not found" });
  } else {
    const isValidPassword = bcrypt.compare(password, user?.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);
    user.otp = otp.toString();
    const updatedUser = await user.save();
    return res
      .status(200)
      .json({ message: "OTP generated", otp: updatedUser.otp });
  }
};

const loginUser = async (req: Request, res: Response) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ message: "Email and otp are required" });
  }
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Invalid email" });
  } else {
    const isOtpValid = otp === (user.otp || "000000");
    if (!isOtpValid)
      return res.status(401).json({ message: "Enter valid Otp" });
    user.otp = null;
    user.save();

    const token = jsonwebtoken.sign(
      {
        userId: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "1h" }
    );
    return res.status(200).json({ message: "Login successful", token: token });
  }
};

const getUser = async (req: any, res: Response) => {
  console.log(req.user);

  return res
    .status(200)
    .json({ message: "Reached Protected Route", username: req.user.name });
};

export { createUser, generateOtp, loginUser, getUser };
