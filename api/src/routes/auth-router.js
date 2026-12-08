import express from "express";
import { AuthController } from "../controllers/auth-controller.js";
import { database } from "../db.js";
import { authenticate, optionalAuthenticate } from "../middlewares/authentication.js";
import { UserModel } from "../models/user-model.js";
import { AuthService } from "../services/auth-service.js";

const authRouter = express.Router();
const userModel = new UserModel(database);
const authService = new AuthService(userModel);
const authController = new AuthController(authService);

authRouter.post("/login", authController.login);
authRouter.post("/register", authController.register);
authRouter.post("/logout", authController.logout);
authRouter.get("/me", optionalAuthenticate, authController.getMe);
authRouter.patch("/me", authenticate, authController.updateProfile);
authRouter.patch("/password", authenticate, authController.changePassword);

export default authRouter;
