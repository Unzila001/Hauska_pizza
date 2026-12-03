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

  async updateStatus(id, status) {
    await this.#database.query(
      "UPDATE `orders` SET `status` = ? WHERE `id` = ?",
      [status, id],
    );

    return this.findById(id);
  }

  #toOrder(row) {
    return {
      id: row.id,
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
    };
  }
}
