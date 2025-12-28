import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env";

interface IGenerateTokenPayload {
  payload: object;
  expiresIn?: jwt.SignOptions["expiresIn"];
}

export interface ITokenDecoded {
  id: string;
  email: string;
}

export const generateToken = ({
  payload,
  expiresIn = "1h",
}: IGenerateTokenPayload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
};

export const verifyToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as ITokenDecoded;
    return decoded;
  } catch (error) {
    throw new Error("Invalid token");
  }
};
