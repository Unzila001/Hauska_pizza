import { ApiError } from "../errors/api-error.js";
import {
  createOrderSchema,
  orderCustomerSchemas,
} from "../schemas/order-schema.js";

export class OrderService {
  #orderModel;
  #userModel;
  #restaurantSettingsModel;
  #menuModel;

  constructor(orderModel, userModel, restaurantSettingsModel, menuModel) {
    this.#orderModel = orderModel;
    this.#userModel = userModel;
    this.#restaurantSettingsModel = restaurantSettingsModel;
    this.#menuModel = menuModel;
  }

  async create(payload, claims) {
    const order = createOrderSchema.parse(payload);

    // Retrieve current restaurant settings
    const settings = await this.#restaurantSettingsModel.getSettings();

    if (!settings) {
      throw ApiError.unavailable("Restaurant settings unavailable.");
    }

    // Check restaurant availability
    if (!settings.isRestaurantOpen) {
      throw ApiError.conflict("The restaurant is currently closed.");
    }

    if (!settings.acceptOnlineOrders) {
      throw ApiError.conflict("Online ordering is currently unavailable.");
    }

    if (order.orderType === "delivery" && !settings.deliveryAvailable) {
      throw ApiError.conflict("Delivery is currently unavailable.");
    }

    if (order.orderType === "pickup" && !settings.pickupAvailable) {
      throw ApiError.conflict("Pickup is currently unavailable.");
    }

    // Calculate subtotal using actual database prices
    let subtotalCents = 0;

    for (const item of order.items) {
      const menuItem = await this.#menuModel.findById(item.menuItemId);

      if (!menuItem) {
        throw ApiError.notFound("Menu item not found.");
      }

      subtotalCents += menuItem.priceCents * item.quantity;
    }

    // Enforce minimum delivery order amount
    if (
      order.orderType === "delivery" &&
      subtotalCents < settings.minimumOrder
    ) {
      throw ApiError.conflict(
        `Minimum delivery order is €${(settings.minimumOrder / 100).toFixed(2)}.`,
      );
    }

    // Calculate delivery fee and final total
    const deliveryFeeCents =
      order.orderType === "delivery" ? settings.deliveryFee : 0;

    const totalCents = subtotalCents + deliveryFeeCents;

    // Validate submitted order total
    if (Math.round(order.totalPrice * 100) !== totalCents) {
      throw ApiError.conflict(
        "Order total has changed. Please refresh your cart.",
      );
    }

    // Preserve customer details supplied during checkout
    let customer = Object.fromEntries(
      Object.entries(order.customer ?? {}).filter(([, value]) => value != null),
    );

    let userId = null;

    // Check whether the customer session has expired
    if (order.requireAccount && !claims?.sub) {
      throw ApiError.unauthorized(
        "Your session has expired. Log in again to continue.",
      );
    }

    if (claims?.sub) {
      const user = await this.#userModel.findById(claims.sub);

      if (!user) {
        throw ApiError.unauthorized("Account not found.");
      }

      customer = {
        ...user,
        address: user.address ?? user.adress,
        ...customer,
      };

      userId = user.id;
    }

    // Validate customer details according to order type
    const details = orderCustomerSchemas[order.orderType].parse(customer);

    try {
      const orderId = await this.#orderModel.create({
        ...details,
        userId,
        requestId: order.requestId,
        comment: order.comment,
        orderType: order.orderType,
        totalPrice: totalCents / 100,
        items: order.items,
      });

      return { orderId, message: "Order created" };
    } catch (error) {
      // Prevent duplicate order submissions
      if (!order.requestId || error.code !== "ER_DUP_ENTRY") {
        throw error;
      }

      const existing = await this.#orderModel.findByRequestId(order.requestId);

      if (!existing || String(existing.userId) !== String(userId)) {
        throw ApiError.conflict("This order request has already been used.");
      }

      return { orderId: existing.id, message: "Order created" };
    }
  }

  async listForUser(claims) {
    const userId = claims?.sub;

    if (!userId) {
      throw ApiError.unauthorized();
    }

    return this.#orderModel.listByUser(userId);
  }

  async getOrder(claims, orderId) {
    const userId = claims?.sub;

    if (!userId) {
      throw ApiError.unauthorized();
    }

    const order = await this.#orderModel.findByIdWithItems(orderId);

    if (!order || String(order.userId) !== String(userId)) {
      throw ApiError.notFound("Order not found.");
    }

    // Return order details without the customer's personal information
    return {
      id: order.id,
      status: order.status,
      amount: order.amount,
      itemCount: order.itemCount,
      orderType: order.orderType,
      comment: order.comment,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      items: order.items,
    };
  }
}
