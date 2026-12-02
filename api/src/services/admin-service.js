import { ApiError } from "../errors/api-error.js";

export class AdminService {
  #userModel;
  #orderModel;

  constructor(userModel, orderModel) {
    this.#userModel = userModel;
    this.#orderModel = orderModel;
  }

  listCustomers() {
    return this.#userModel.listAll();
  }

  listOrders() {
    return this.#orderModel.listAll();
  }

  async updateOrderStatus(id, status) {
    const order = await this.#orderModel.updateStatus(id, status);

    if (!order) {
      throw ApiError.notFound("Order not found.");
    }

    return order;
  }
}
