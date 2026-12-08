import { z } from "zod";

const orderIdSchema = z.coerce.number().int().positive();

export class OrderController {
  #orderService;

  constructor(orderService) {
    this.#orderService = orderService;
  }

  create = async (req, res) => {
    const order = await this.#orderService.create(
      req.body ?? {},
      res.locals.user,
    );

    return res.status(201).json(order);
  };

  listMine = async (req, res) => {
    const orders = await this.#orderService.listForUser(res.locals.user);

    return res.json({ orders });
  };

  getOrder = async (req, res) => {
    const orderId = orderIdSchema.parse(req.params.id);
    const order = await this.#orderService.getOrder(
      res.locals.user,
      orderId,
    );

    return res.json({ order });
  };
}
