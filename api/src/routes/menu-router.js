import express from "express";
import { MenuController } from "../controllers/menu-controller.js";
import { database } from "../db.js";
import { MenuModel } from "../models/menu-model.js";
import { MenuService } from "../services/menu-service.js";

const menuRouter = express.Router();
const menuModel = new MenuModel(database);
const menuService = new MenuService(menuModel);
const menuController = new MenuController(menuService);

menuRouter.get("/", menuController.getMenu);

export default menuRouter;
