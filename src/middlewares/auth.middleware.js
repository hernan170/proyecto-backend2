import passport from "passport";

export const register = (req, res, next) => {

}

export const authorizeRoles = (roles) => {
  return (req, res, next) => {
    // verificar que exuista req.user
    if (!req.user) return res.status(401).json({ message: "NO autenticado" });

    if (req.user.role === "admin" || roles.includes(req.user.role))
      return next();

    return res
      .status(403)
      .json({ message: "Acceso denegado. No tenes los permisos suficientes" });
  };
};