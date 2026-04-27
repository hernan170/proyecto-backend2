import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import session from 'express-session';

import userRoutes from './routes/user.router.js';
import authRoutes from './routes/auth.router.js';
import connectDb from './config/db.js';
import initializePassport from './middlewares/passport.config.js';
import { globalErrorHandler } from './middlewares/errorHandler.js';
import { env } from './config/env.js';

const app = express();
const port = env.PORT || 3000;
app.set('PORT', port);
const secret = env.session_secret;


initializePassport();
connectDb();


initializePassport();
connectDb();

// Middlewares
app.use(passport.initialize());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
    session({
        secret: secret,
        resave: false,
        saveUninitialized: false,
    }),
);


app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);


app.use(globalErrorHandler);

app.listen(app.get('PORT'), () => {
    console.log(`Server is running on http://localhost:${app.get('PORT')}`);
});
