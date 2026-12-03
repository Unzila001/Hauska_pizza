export class RestaurantSettingsController {
  constructor(restaurantSettingsService) {
    this.restaurantSettingsService = restaurantSettingsService;
  }

  // Retrieve current restaurant settings
  getSettings = async (req, res) => {
    const settings = await this.restaurantSettingsService.getSettings();

    res.status(200).json({ settings });
  };

  // Update restaurant settings
  updateSettings = async (req, res) => {
    const settings = await this.restaurantSettingsService.updateSettings(
      req.body,
    );

    res.status(200).json({ settings });
  };
}
