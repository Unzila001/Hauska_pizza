import { action, makeObservable, observable } from "mobx";
import {
  fetchRestaurantSettings,
  updateRestaurantSettings,
} from "../../utils/admin.js";

export class RestaurantSettings {
  // Restaurant information
  restaurantName = "Hauska Pizza";
  phoneNumber = "";
  email = "";
  address = "Kaivopiha, 00100 Helsinki";

  // Opening hours
  weekdayOpening = "10:00";
  weekdayClosing = "21:00";
  weekendOpening = "11:00";
  weekendClosing = "22:00";

  // Order settings
  isRestaurantOpen = true;
  acceptOnlineOrders = true;
  pickupAvailable = true;
  deliveryAvailable = true;
  preparationTime = 25;

  // Delivery Settings (prices in cents)
  deliveryFee = 290;
  minimumOrder = 1500;

  // Allow MobX to track restaurant settings
  constructor() {
    makeObservable(this, {
      restaurantName: observable,
      phoneNumber: observable,
      email: observable,
      address: observable,

      weekdayOpening: observable,
      weekdayClosing: observable,
      weekendOpening: observable,
      weekendClosing: observable,

      isRestaurantOpen: observable,
      acceptOnlineOrders: observable,
      pickupAvailable: observable,
      deliveryAvailable: observable,
      preparationTime: observable,

      deliveryFee: observable,
      minimumOrder: observable,
      updateSettings: action,
    });
  }

  // Define the storage key for restaurant settings
  default() {
    return {
      restaurantSettings: undefined,
    };
  }

  //   Prepare restaurant settings fir browser storage
  toJSON() {
    return {
      restaurantSettings: {
        restaurantName: this.restaurantName,
        phoneNumber: this.phoneNumber,
        email: this.email,
        address: this.address,

        weekdayOpening: this.weekdayOpening,
        weekdayClosing: this.weekdayClosing,
        weekendOpening: this.weekendOpening,
        weekendClosing: this.weekendClosing,

        isRestaurantOpen: this.isRestaurantOpen,
        acceptOnlineOrders: this.acceptOnlineOrders,
        pickupAvailable: this.pickupAvailable,
        deliveryAvailable: this.deliveryAvailable,
        preparationTime: this.preparationTime,

        deliveryFee: this.deliveryFee,
        minimumOrder: this.minimumOrder,
      },
    };
  }

  //   Restore restaurant settings from browser storage
  hydrate(data) {
    if (data?.restaurantSettings) {
      this.updateSettings(data.restaurantSettings);
    }
  }

  // Load restaurant settings from the database
  async loadSettings() {
    const response = await fetchRestaurantSettings();
    this.updateSettings(response.settings);
  }

  // Save restaurant settings to the database
  async saveSettings(settings) {
    const response = await updateRestaurantSettings(settings);
    this.updateSettings(response.settings);
  }

  // Update restaurant settings with saved values
  updateSettings(settings) {
    Object.keys(settings).forEach((key) => {
      if (Object.hasOwn(this, key)) {
        this[key] = settings[key];
      }
    });
  }
}
