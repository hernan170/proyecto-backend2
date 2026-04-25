import { Router }from "express";
import passport from "passport";
import { generateToken, verifyRefreshToken } from "../utils/jwt.js";
import { comparePassword } from "../utils/auth.js";
import { validateLogin } from "../middlewares/validator.middleware.js";
import { userModel } from "../models/user.model.js";
import { env } from "../config/env.js";

const router = Router();






export default router;