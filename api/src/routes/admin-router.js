import express from "express";
import { AdminController } from "../controllers/admin-controller.js";
import { MenuController } from "../controllers/menu-controller.js";
import { UploadController } from "../controllers/upload-controller.js";
import { database } from "../db.js";
import { authenticate, requireAdmin } from "../middlewares/authentication.js";
import { uploadMenuImage } from "../middlewares/upload.js";
import { MenuModel } from "../models/menu-model.js";
import { OrderModel } from "../models/order-model.js";
import { UserModel } from "../models/user-model.js";
import { AdminService } from "../services/admin-service.js";
import { MenuService } from "../services/menu-service.js";

import { RestaurantSettingsModel } from "../models/restaurant-settings-model.js";
import { RestaurantSettingsService } from "../services/restaurant-settings-service.js";
import { RestaurantSettingsController } from "../controllers/restaurant-settings-controller.js";

const adminRouter = express.Router();
const userModel = new UserModel(database);
const orderModel = new OrderModel(database);
const adminService = new AdminService(userModel, orderModel);
const adminController = new AdminController(adminService);
const menuModel = new MenuModel(database);
const menuService = new MenuService(menuModel);
const menuController = new MenuController(menuService);
const uploadController = new UploadController();

// Initialize restaurant settings components
const restaurantSettingsModel = new RestaurantSettingsModel(database);

const restaurantSettingsService = new RestaurantSettingsService(
  restaurantSettingsModel,
);

const restaurantSettingsController = new RestaurantSettingsController(
  restaurantSettingsService,
);

adminRouter.use(authenticate, requireAdmin(userModel));
adminRouter.get("/customers", adminController.listCustomers);
adminRouter.get("/orders", adminController.listOrders);
adminRouter.get("/orders/:id", adminController.getOrder);
adminRouter.patch("/orders/:id/status", adminController.updateOrderStatus);
adminRouter.get("/menu", menuController.getMenu);
adminRouter.post("/menu", menuController.createItem);
adminRouter.patch("/menu/:id", menuController.updateItem);
adminRouter.delete("/menu/:id", menuController.deleteItem);
adminRouter.post(
  "/uploads/menu",
  uploadMenuImage,
  uploadController.uploadMenuImage,
);

// Allow administrators to update restaurant settings
adminRouter.patch("/settings", restaurantSettingsController.updateSettings);

export default adminRouter;
