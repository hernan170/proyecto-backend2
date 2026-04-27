import { Router }from "express";
import passport from "passport";
import { generateToken, verifyRefreshToken } from "../utils/jwt.js";
import { comparePassword } from "../utils/auth.js";
import { validateLogin } from "../middlewares/validator.middleware.js";
import { userModel } from "../models/user.model.js";
import { env } from "../config/env.js";

const router = Router();

router.get("/github", passport.authenticate("github", { scope: ["user:email"]}),
);

router.get("/github/callback", passport.authenticate("github", { failureRedirect: "/login" }),
(req, res) => {
    res.redirect("/api/users/profile");
  },
);

router.post("/login", validateLogin, async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email});
        const isValidPassword = await comparePassword(password, user.password);
        if (!user || !isValidPassword) {
            return res.status(401).json({ message: "Credenciales inválidas." });
        }

        const { accesToken, refreshToken } = generateToken(user);
        req.session.user = {
            id: user._id,
            email: user.email
        };

        const isMobile = req.body.client === "mobile";
        if (isMobile) {
            return res.status(200).json({ message: "Login exitoso.", accesToken, refreshToken, user: req.session.user });
        }

        res.cookie("accessToken", accesToken, { httpOnly: true, secure: env.mode === "production", sameSite: "lax", maxAge: 15 * 60 * 1000 });
        res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: env.mode === "production", sameSite: "lax", maxAge: 7 * 24 * 60 * 1000 });
    
        res.status(200).json({ message: "Sesion iniciada", user: req.session.user});
    } catch (error) {
        res.status(500).json({message:"Error interno del servidor", error: error.message});
    }
});

router.post("/refresh", async (req, res) => {
    const token = req.cookies?.refreshToken || req.body?.refreshToken;
    if (!token) return res.status(401).json({ message: "No se proporcionó un token de actualización." });

    try {
        const decoded = verifyRefreshToken(token);
        const user = await userModel.findById(decoded.id || decoded._id);
        if (!user) return res.status(404).json({ message: "Usuario no encontrado." });
    
        const { accesToken } = generateTokens(user);

        const isMobile = req.body.client === "mobile";
        if (isMobile) return res.status(200).json({ accesToken });
       
       
        res.cookie("accessToken", accessToken, { httpOnly: true, secure: env.mode === "production", sameSite: "lax", maxAge: 7 * 24 * 60 * 1000 });
        res.status(200).json({ message: "Sesion renovada"});
      } catch (error) {
        res.status(403).json({ message: "Refresh Token de actualización inválido." });
     } 
});

router.post("/logout", async(req, res) => {
    req.session.destroy((err) => {
        if (err) 
            return res.status(500).json({ message: "Error al cerrar sesión." });
            res.clearCookie("connect.sid");
            res.clearCookie("accessToken");
            res.clearCookie("refreshToken");
            res.status(200).json({ message: "Sesión cerrada correctamente." });
        });
}); 











export default router;