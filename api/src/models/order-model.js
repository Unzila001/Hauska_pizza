export class OrderModel {
  #database;

  constructor(database) {
    this.#database = database;
  }

  async create(details) {
    return this.#database.transaction(async (connection) => {
      const result = await connection.query(
        `INSERT INTO \`orders\`
          (\`userId\`, \`firstName\`, \`lastName\`, \`email\`, \`phoneNumber\`,
           \`adress\`, \`city\`, \`postalCode\`, \`comment\`, \`orderType\`,
           \`status\`, \`totalPrice\`, \`requestId\`)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          details.userId ?? null,
          details.firstName ?? null,
          details.lastName ?? null,
          details.email ?? null,
          details.phoneNumber ?? null,
          details.address ?? null,
          details.city ?? null,
          details.postalCode ?? null,
          details.comment ?? "",
          details.orderType,
          details.status ?? "pending",
          details.totalPrice,
          details.requestId ?? null,
        ],
      );

      for (const item of details.items) {
        await connection.query(
          `INSERT INTO \`order_items\`
            (\`orderId\`, \`menuItemId\`, \`quantity\`, \`size\`, \`toppingIds\`)
           VALUES (?, ?, ?, ?, ?)`,
          [
            result.insertId,
            item.menuItemId,
            item.quantity,
            item.size ?? null,
            JSON.stringify(item.toppingIds ?? []),
          ],
        );
      }

      return Number(result.insertId);
    });
  }

  async findByRequestId(requestId) {
    const rows = await this.#database.query(
      "SELECT `id`, `userId` FROM `orders` WHERE `requestId` = ? LIMIT 1",
      [requestId],
    );

    return rows[0] ?? null;
  }

  async listAll() {
    const rows = await this.#database.query(`
      SELECT o.*,
        (SELECT COALESCE(SUM(oi.quantity), 0)
         FROM \`order_items\` oi
         WHERE oi.orderId = o.id) AS itemCount
      FROM \`orders\` o
      ORDER BY o.createdAt DESC, o.id DESC
    `);

    return rows.map((row) => this.#toOrder(row));
  }

  async listByUser(userId) {
    const rows = await this.#database.query(
      `SELECT o.*,
        (SELECT COALESCE(SUM(oi.quantity), 0)
         FROM \`order_items\` oi
         WHERE oi.orderId = o.id) AS itemCount
       FROM \`orders\` o
       WHERE o.userId = ?
       ORDER BY o.createdAt DESC, o.id DESC`,
      [userId],
    );

    return rows.map((row) => this.#toOrder(row));
  }

  async findById(id) {
    const rows = await this.#database.query(
      `SELECT o.*,
        (SELECT COALESCE(SUM(oi.quantity), 0)
         FROM \`order_items\` oi
         WHERE oi.orderId = o.id) AS itemCount
       FROM \`orders\` o
       WHERE o.id = ?
       LIMIT 1`,
      [id],
    );

    return rows[0] ? this.#toOrder(rows[0]) : null;
  }

  async findByIdWithItems(id) {
    const order = await this.findById(id);

    if (!order) return null;

    const rows = await this.#database.query(
      `SELECT
        oi.\`id\`, oi.\`menuItemId\`, oi.\`quantity\`, oi.\`size\`,
        oi.\`toppingIds\`, mi.\`name\`, mi.\`description\`, mi.\`image\`,
        mi.\`priceCents\`
       FROM \`order_items\` oi
       LEFT JOIN \`menu_items\` mi ON mi.\`id\` = oi.\`menuItemId\`
       WHERE oi.\`orderId\` = ?
       ORDER BY oi.\`id\``,
      [id],
    );

    return {
      ...order,
      items: rows.map((row) => {
        const priceCents = Number(row.priceCents ?? 0);
        const quantity = Number(row.quantity);

        return {
          id: row.id,
          menuItemId: row.menuItemId,
          name: row.name ?? `Menu item #${row.menuItemId}`,
          description: row.description ?? "",
          image: row.image ?? null,
          quantity,
          size: row.size === null ? null : Number(row.size),
          toppingIds: this.#parseToppingIds(row.toppingIds),
          priceCents,
          lineTotal: priceCents * quantity,
        };
      }),
    };
  }

  async updateStatus(id, status) {
    await this.#database.query(
      "UPDATE `orders` SET `status` = ?, `updatedAt` = CURRENT_TIMESTAMP WHERE `id` = ?",
      [status, id],
    );

    return this.findById(id);
  }

  #toOrder(row) {
    return {
      id: row.id,
      userId: row.userId,
      customer:
        [row.firstName, row.lastName].filter(Boolean).join(" ") || "Guest",
      firstName: row.firstName,
      lastName: row.lastName,
      email: row.email,
      phoneNumber: row.phoneNumber,
      address: row.adress,
      city: row.city,
      postalCode: row.postalCode,
      comment: row.comment,
      orderType: row.orderType,
      status: row.status,
      amount: Number(row.totalPrice),
      itemCount: Number(row.itemCount ?? 0),
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }

  #parseToppingIds(value) {
    if (Array.isArray(value)) return value.map(Number);

    if (typeof value === "string") {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed.map(Number) : [];
      } catch {
        return [];
      }
    }

    return [];
  }
}
