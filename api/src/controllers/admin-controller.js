import { z } from "zod";
import { updateOrderStatusSchema } from "../schemas/order-schema.js";

const orderIdSchema = z.coerce.number().int().positive();

export class AdminController {
  #adminService;

  constructor(adminService) {
    this.#adminService = adminService;
  }

  listCustomers = async (req, res) => {
    const customers = await this.#adminService.listCustomers();

    return res.json({ customers });
  };

  listOrders = async (req, res) => {
    const orders = await this.#adminService.listOrders();

    return res.json({ orders });
  };

  getOrder = async (req, res) => {
    const id = orderIdSchema.parse(req.params.id);
    const order = await this.#adminService.getOrder(id);

    return res.json({ order });
  };

  updateOrderStatus = async (req, res) => {
    const id = orderIdSchema.parse(req.params.id);
    const { status } = updateOrderStatusSchema.parse(req.body ?? {});
    const order = await this.#adminService.updateOrderStatus(id, status);

    return res.json({ order });
  };
}
