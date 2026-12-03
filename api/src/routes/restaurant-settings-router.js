import express from "express";
import { database } from "../db.js";
import { RestaurantSettingsModel } from "../models/restaurant-settings-model.js";
import { RestaurantSettingsService } from "../services/restaurant-settings-service.js";
import { RestaurantSettingsController } from "../controllers/restaurant-settings-controller.js";

// Create the router
const restaurantSettingsRouter = express.Router();

// Initialize model, service and controller
const restaurantSettingsModel = new RestaurantSettingsModel(database);

const restaurantSettingsService = new RestaurantSettingsService(
  restaurantSettingsModel,
);

const restaurantSettingsController = new RestaurantSettingsController(
  restaurantSettingsService,
);

// Public route to retrieve restaurant settings
restaurantSettingsRouter.get("/", restaurantSettingsController.getSettings);

export default restaurantSettingsRouter;
