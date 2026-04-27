import dotenv from 'dotenv';
dotenv.config();

export const env = {
  PORT: process.env.PORT || 3000,
  MONGODB_URI: process.env.DB_URL || 'mongodb://localhost:27017/backend2',
  jwt_secret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  jwt_refresh_token: process.env.REFRESH_SECRET || 'your-refresh-token-key-change-in-production',
  session_secret: process.env.SESSION_SECRET || 'your-session-secret-change-in-production',
};
