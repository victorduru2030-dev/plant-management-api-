import { Request, Response } from "express";
import { Users } from "../data/models/user.model";
import { UserParam } from "../types";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const createToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "mysecretkey", {
    expiresIn: "7d", 
  });
};

export const createUser = async (req: Request, res: Response) => {
  const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const userData: UserParam = req.body;

  if (
    !passwordPattern.test(userData.password) ||
    !emailPattern.test(userData.email)
  ) {
    return res.status(400).json({
      message: "Invalid email or password requirements not met.",
    });
  }

  try {
    const { password, name, email } = userData;
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await Users.createUser({
      name,
      email,
      password: hashedPassword,
    } as any);
    
    const token = createToken(user._id.toString());
    return res.status(201).json({
      message: "Account created successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(400).json({
      data: null,
      message: "Error creating account",
    });
  }
};



export const loginUser = async (req: Request, res: Response) => {
  const userData: UserParam = req.body;

  try {
    const user = await Users.findOne({ email: userData.email });

    if (!user) {
      return res
        .status(401)
        .json({ data: null, message: "Invalid email or password" });
    }

    const passwordMatches = await bcrypt.compare(
      userData.password,
      user.password
    );

    if (!passwordMatches) {
      return res
        .status(401)
        .json({ data: null, message: "Invalid email or password" });
    }
const token = createToken(user._id.toString());
    return res.status(200).json({
      message: "Login successful",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      data: null,
      message: "Server Error",
    });
  }
};
 

export const uploadProfileImage = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No profile image uploaded",
        data: null,
      });
    }

    res.status(200).json({
      message: "Profile image uploaded successfully",
      data: {
        originalName: req.file.originalname,
        filename: req.file.filename,
        path: req.file.path,
        size: req.file.size,
        mimetype: req.file.mimetype,
      },
    });
  } catch (error) {
    res.status(400).json({
      message: "Error uploading profile image",
      data: null,
    });
  }
};