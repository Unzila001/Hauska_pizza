import { ApiError } from "../errors/api-error.js";
import { createOrderSchema } from "../schemas/order-schema.js";

export class OrderService {
  #orderModel;
  #userModel;

  constructor(orderModel, userModel) {
    this.#orderModel = orderModel;
    this.#userModel = userModel;
  }

  async create(payload, claims) {
    const order = createOrderSchema.parse(payload);    let customer = order.customer ?? {};
    let userId = null;

    if (claims?.sub) {
      const user = await this.#userModel.findById(claims.sub);

      if (!user) {
        throw ApiError.unauthorized("Account not found.");
      }

      customer = user;
      userId = user.id;
    }

    const orderId = await this.#orderModel.create({
      userId,
      firstName: customer.firstName ?? null,
      lastName: customer.lastName ?? null,
      email: customer.email ?? null,
      phoneNumber: customer.phoneNumber ?? null,
      address: customer.address ?? customer.adress ?? null,
      city: customer.city ?? null,
      postalCode: customer.postalCode ?? null,
      comment: order.comment,
      orderType: order.orderType,
      totalPrice: order.totalPrice,
      items: order.items,
    });

    return { orderId, message: "Order created" };
  }

  async listForUser(claims) {
    const userId = claims?.sub;

    if (!userId) {
      throw ApiError.unauthorized();
    }

    return this.#orderModel.listByUser(userId);
  }
}
