import { updateRestaurantSettingsSchema } from "../schemas/restaurant-settings-schema.js";
import { ApiError } from "../errors/api-error.js";

export class RestaurantSettingsService {
  constructor(restaurantSettingsModel) {
    this.restaurantSettingsModel = restaurantSettingsModel;
  }

  // Retrieve current restaurant settings
  async getSettings() {
    const settings = await this.restaurantSettingsModel.getSettings();

    // Check whether restaurant settings exist
    if (!settings) {
      throw ApiError.notFound("Restaurant settings not found");
    }

    return settings;
  }

  // Validate and update restaurant settings
  async updateSettings(data) {
    // Validate incoming data using Zod
    const settings = updateRestaurantSettingsSchema.parse(data);

    // Save validated settings to the database
    const updatedSettings =
      await this.restaurantSettingsModel.updateSettings(settings);

    if (!updatedSettings) {
      throw ApiError.notFound("Restaurant settings not found");
    }

    return updatedSettings;
  }
}
