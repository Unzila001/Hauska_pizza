import express from "express";
import { AdminController } from "../controllers/admin-controller.js";
import { database } from "../db.js";
import { authenticate, requireAdmin } from "../middlewares/authentication.js";
import { OrderModel } from "../models/order-model.js";
import { UserModel } from "../models/user-model.js";
import { AdminService } from "../services/admin-service.js";

const adminRouter = express.Router();
const userModel = new UserModel(database);
const orderModel = new OrderModel(database);
const adminService = new AdminService(userModel, orderModel);
const adminController = new AdminController(adminService);

adminRouter.use(authenticate, requireAdmin(userModel));
adminRouter.get("/customers", adminController.listCustomers);
adminRouter.get("/orders", adminController.listOrders);
adminRouter.patch("/orders/:id/status", adminController.updateOrderStatus);

export default adminRouter;
