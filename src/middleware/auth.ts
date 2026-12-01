import { Request, Response, NextFunction } from "express";
import { JwtPayload } from "jsonwebtoken";
import { Users } from "../data/models/user.model";
import { VerifyToken } from "../helper";

export const authenticateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No JWT provided" });
  }

  const token = authHeader.split(" ")[1];

  let decoded: string | JwtPayload;

  try {
    decoded = VerifyToken(token);
  } catch (error) {
    return res.status(401).json({ message: "Invalid JWT" });
  }

  if (typeof decoded === "string" || !decoded.id) {
    return res.status(401).json({ message: "Invalid JWT payload" });
  }

  try {
    const user = await Users.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    res.locals.user = user;
    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};