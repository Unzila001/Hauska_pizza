export class FavoriteModel {
  #database;

  constructor(database) {
    this.#database = database;
  }

  async listForUser(userId) {
    const rows = await this.#database.query(
      `SELECT \`menuItemId\`
       FROM \`favorites\`
       WHERE \`userId\` = ?
       ORDER BY \`createdAt\` DESC, \`menuItemId\` DESC`,
      [userId],
    );

    return rows.map((row) => Number(row.menuItemId));
  }

  async add(userId, menuItemId) {
    await this.#database.query(
      `INSERT INTO \`favorites\` (\`userId\`, \`menuItemId\`)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE \`menuItemId\` = VALUES(\`menuItemId\`)`,
      [userId, menuItemId],
    );
  }

  async remove(userId, menuItemId) {
    await this.#database.query(
      "DELETE FROM `favorites` WHERE `userId` = ? AND `menuItemId` = ?",
      [userId, menuItemId],
    );
  }
}
