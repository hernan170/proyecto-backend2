import userModel from "../models/user.model.js";

export const getAll = async (req, res) => {
 
  const users = await userModel.find();
  res.status(200).json({ message: "Lista de usuarios", payload: users });
};

export const getProfile = async (req, res) => {
    res.status(200).json({ message: "Perfil de usuario", payload: req.user });
}
