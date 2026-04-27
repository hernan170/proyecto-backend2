import passport from 'passport';

export const register = (req, res, next) => {

}

export const registerGuard = (req, res, next) => {
  next();
};

export const passportAuthGuard = passport.authenticate('jwt', { session: false });

export const authorizeRoles = (roles) => {
  return (req, res, next) => {
    
    if (!req.user) return res.status(401).json({ message: 'NO autenticado' });

    if (req.user.role === 'admin' || roles.includes(req.user.role))
      return next();

    return res
      .status(403)
      .json({ message: 'Acceso denegado. No tenes los permisos suficientes' });
  };
};
