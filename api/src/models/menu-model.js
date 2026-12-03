export class MenuModel {
  #database;

  constructor(database) {
    this.#database = database;
  }

  async listAll() {
    const rows = await this.#database.query(
      "SELECT * FROM `menu_items` ORDER BY `id`",
    );

    return rows.map((row) => this.#toMenuItem(row));
  }

  async findById(id) {
    const rows = await this.#database.query(
      "SELECT * FROM `menu_items` WHERE `id` = ? LIMIT 1",
      [id],
    );

    return rows[0] ? this.#toMenuItem(rows[0]) : null;
  }

  async create(item) {
    const result = await this.#database.query(
      `INSERT INTO \`menu_items\`
        (\`name\`, \`description\`, \`priceCents\`, \`tag\`, \`category\`,
         \`itemType\`, \`image\`, \`canColor\`, \`canAccent\`)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        item.name,
        item.description,
        item.priceCents,
        item.tag ?? null,
        item.category,
        item.itemType,
        item.image ?? null,
        item.canColor ?? null,
        item.canAccent ?? null,
      ],
    );

    return this.findById(Number(result.insertId));
  }

  async update(id, item) {
    await this.#database.query(
      `UPDATE \`menu_items\` SET
        \`name\` = ?, \`description\` = ?, \`priceCents\` = ?, \`tag\` = ?,
        \`category\` = ?, \`itemType\` = ?, \`image\` = ?,
        \`canColor\` = ?, \`canAccent\` = ?
       WHERE \`id\` = ?`,
      [
        item.name,
        item.description,
        item.priceCents,
        item.tag ?? null,
        item.category,
        item.itemType,
        item.image ?? null,
        item.canColor ?? null,
        item.canAccent ?? null,
        id,
      ],
    );

    return this.findById(id);
  }

  async remove(id) {
    const result = await this.#database.query(
      "DELETE FROM `menu_items` WHERE `id` = ?",
      [id],
    );

    return result.affectedRows > 0;
  }

  #toMenuItem(row) {
    const priceCents = Number(row.priceCents);

    return {
      id: row.id,
      name: row.name,
      description: row.description,
      priceCents,
      price: `€${(priceCents / 100).toFixed(2)}`,
      tag: row.tag,
      category: row.category,
      itemType: row.itemType,
      image: row.image,
      canColor: row.canColor,
      canAccent: row.canAccent,
    };
  }
}
