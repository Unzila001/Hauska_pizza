import express from "express";
import { FavoriteController } from "../controllers/favorite-controller.js";
import { database } from "../db.js";
import { authenticate } from "../middlewares/authentication.js";
import { FavoriteModel } from "../models/favorite-model.js";
import { MenuModel } from "../models/menu-model.js";
import { FavoriteService } from "../services/favorite-service.js";

const favoriteRouter = express.Router();
const favoriteModel = new FavoriteModel(database);
const menuModel = new MenuModel(database);
const favoriteService = new FavoriteService(favoriteModel, menuModel);
const favoriteController = new FavoriteController(favoriteService);

favoriteRouter.use(authenticate);
favoriteRouter.get("/", favoriteController.list);
favoriteRouter.post("/:menuItemId", favoriteController.add);
favoriteRouter.delete("/:menuItemId", favoriteController.remove);

export default favoriteRouter;
