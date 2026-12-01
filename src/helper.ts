import jwt from "jsonwebtoken";

const createToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "mysecretkey", {
    expiresIn: "7d", 
  });
};


export const VerifyToken = (token: string) => {
  return jwt.verify(token, process.env.JWT_SECRET || "mysecretkey");
};
