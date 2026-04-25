import { Router } from "express";
import { getAll, getProfile } from "../controllers/user.controller.js";
import { authorizeRoles, registerGuard, passportAuthGuard } from "../middlewares/auth.middleware.js";

const router = Router();





export default router;
