import express from "express";
import { OrderController } from "../controllers/order-controller.js";
import { database } from "../db.js";
import { optionalAuthenticate } from "../middlewares/authentication.js";
import { OrderModel } from "../models/order-model.js";
import { UserModel } from "../models/user-model.js";
import { OrderService } from "../services/order-service.js";

const orderRouter = express.Router();
const orderModel = new OrderModel(database);
const userModel = new UserModel(database);
const orderService = new OrderService(orderModel, userModel);
const orderController = new OrderController(orderService);

orderRouter.post("/", optionalAuthenticate, orderController.create);

export default orderRouter;
