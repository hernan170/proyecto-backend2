import express from 'express';
import cookieParser from 'cookie-parser';
import passport from "passport";
import session from "express-session";
import FileStore from "session-file-store";
import MongoStore from "connect-mongo";




import userRoutes from "./routes/user.router.js";
import authRoutes from "./routes/auth.router.js";
import connectDb from "./config/db.js";
import initializePassport from "./middlewares/passport.config.js";
import { globalErrorHandler } from "./middlewares/errorHandler.js";
import { env } from "./config/env.js";


import dotenv from 'dotenv';
dotenv.config();


const app = express();
const port = 3000;
app.set("PORT", env.PORT || port);
const secret = env.session_secret;
const fileStore = FileStore(session);

initializePassport();
app.use(passport.initialize());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
    session({
        store: MongoStore.create({
            mongoUrl: env.db_url,
            mongoOptions: { useNewUrlParser: true, useUnifiedTopology: true },
            ttl: 80000,
        }),
        secret,
        resave: false,
        saveUninitialized: false,
    }),
);



app.listen(app.get("PORT"), () => {
    console.log(`Server is running on http://localhost:${app.get(PORT)}`);
});
