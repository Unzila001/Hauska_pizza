import { ApiError } from "../errors/api-error.js";
import {
  createOrderSchema,
  orderCustomerSchemas,
} from "../schemas/order-schema.js";

export class OrderService {
  #orderModel;
  #userModel;

  constructor(orderModel, userModel) {
    this.#orderModel = orderModel;
    this.#userModel = userModel;
  }

  async create(payload, claims) {
    const order = createOrderSchema.parse(payload);
    let customer = Object.fromEntries(
      Object.entries(order.customer ?? {}).filter(([, value]) => value != null),
    );
    let userId = null;

    if (order.requireAccount && !claims?.sub) {
      throw ApiError.unauthorized("Your session has expired. Log in again to continue.");
    }

    if (claims?.sub) {
      const user = await this.#userModel.findById(claims.sub);

      if (!user) {
        throw ApiError.unauthorized("Account not found.");
      }

      customer = { ...user, address: user.address ?? user.adress, ...customer };
      userId = user.id;
    }

    const details = orderCustomerSchemas[order.orderType].parse(customer);

    try {
      const orderId = await this.#orderModel.create({
        ...details,
        userId,
        requestId: order.requestId,
        comment: order.comment,
        orderType: order.orderType,
        totalPrice: order.totalPrice,
        items: order.items,
      });

      return { orderId, message: "Order created" };
    } catch (error) {
      if (!order.requestId || error.code !== "ER_DUP_ENTRY") throw error;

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
}
