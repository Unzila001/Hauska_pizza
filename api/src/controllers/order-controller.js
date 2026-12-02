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
}
