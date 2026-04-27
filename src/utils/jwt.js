import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
const { jwt_secret, jwt_refresh_token } = env;

export const generateTokens = (user) => {
    const accessToken = jwt.sign({ id: user._id, email: user.email },
        jwt_secret, { expiresIn: '15m' },
    );
    const refreshToken = jwt.sign({ id: user._id },
        jwt_refresh_token, { expiresIn: '7d' },
    );
    return { accessToken, refreshToken };
};

export const generateToken = (user) => {
    const accessToken = jwt.sign({ id: user._id, email: user.email },
        jwt_secret, { expiresIn: '15m' },
    );
    const refreshToken = jwt.sign({ id: user._id },
        jwt_refresh_token, { expiresIn: '7d' },
    );
    return { accesToken: accessToken, refreshToken };
};

export const verifyRefreshToken = (token) => {
    try {
        return jwt.verify(token, jwt_refresh_token);
    } catch (error) {
        return null;
    }
};
