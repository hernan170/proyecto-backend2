import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
const { jwt_secret, jwt_refresh_token } = env;

export const generateTokens = (user) => {
    const accessToken = jwt.sign({ id: user._id, email: user.email },
        jwt_secret, { expiresIn: "15m" },
    );
}


