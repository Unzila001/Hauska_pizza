import express from "express";
import { OrderController } from "../controllers/order-controller.js";
import { database } from "../db.js";
import {
  optionalAuthenticate,
  authenticate,
} from "../middlewares/authentication.js";
import { OrderModel } from "../models/order-model.js";
import { UserModel } from "../models/user-model.js";
import { RestaurantSettingsModel } from "../models/restaurant-settings-model.js";
import { OrderService } from "../services/order-service.js";
import { MenuModel } from "../models/menu-model.js";

const orderRouter = express.Router();
const orderModel = new OrderModel(database);
const userModel = new UserModel(database);

// Access restaurant settings from the database
const restaurantSettingsModel = new RestaurantSettingsModel(database);

const menuModel = new MenuModel(database);

const orderService = new OrderService(
  orderModel,
  userModel,
  restaurantSettingsModel,
  menuModel,
);
const orderController = new OrderController(orderService);

orderRouter.get("/", authenticate, orderController.listMine);
orderRouter.get("/:id", authenticate, orderController.getOrder);
orderRouter.post("/", optionalAuthenticate, orderController.create);

export default orderRouter;
