export class RestaurantSettingsModel {
  constructor(database) {
    this.database = database;
  }

  // Retrieve restaurant settings from the database
  async getSettings() {
    const rows = await this.database.query(
      "SELECT * FROM restaurant_settings WHERE id = 1",
    );

    if (!rows.length) {
      return null;
    }

    return this.toSettings(rows[0]);
  }

  // Update restaurant settings in the database
  async updateSettings(settings) {
    await this.database.query(
      `UPDATE restaurant_settings SET
        restaurantName = ?,
        phoneNumber = ?,
        email = ?,
        address = ?,
        weekdayOpening = ?,
        weekdayClosing = ?,
        weekendOpening = ?,
        weekendClosing = ?,
        isRestaurantOpen = ?,
        acceptOnlineOrders = ?,
        pickupAvailable = ?,
        deliveryAvailable = ?,
        preparationTime = ?,
        deliveryFee = ?,
        minimumOrder = ?
      WHERE id = 1`,
      [
        settings.restaurantName,
        settings.phoneNumber,
        settings.email,
        settings.address,
        settings.weekdayOpening,
        settings.weekdayClosing,
        settings.weekendOpening,
        settings.weekendClosing,
        settings.isRestaurantOpen,
        settings.acceptOnlineOrders,
        settings.pickupAvailable,
        settings.deliveryAvailable,
        settings.preparationTime,
        settings.deliveryFee,
        settings.minimumOrder,
      ],
    );

    return this.getSettings();
  }

  // Convert database values into frontend-friendly values
  toSettings(row) {
    return {
      restaurantName: row.restaurantName,
      phoneNumber: row.phoneNumber,
      email: row.email,
      address: row.address,

      weekdayOpening: String(row.weekdayOpening).slice(0, 5),
      weekdayClosing: String(row.weekdayClosing).slice(0, 5),
      weekendOpening: String(row.weekendOpening).slice(0, 5),
      weekendClosing: String(row.weekendClosing).slice(0, 5),

      isRestaurantOpen: Boolean(row.isRestaurantOpen),
      acceptOnlineOrders: Boolean(row.acceptOnlineOrders),
      pickupAvailable: Boolean(row.pickupAvailable),
      deliveryAvailable: Boolean(row.deliveryAvailable),

      preparationTime: Number(row.preparationTime),
      deliveryFee: Number(row.deliveryFee),
      minimumOrder: Number(row.minimumOrder),
    };
  }
}
