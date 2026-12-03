import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { database } from "../src/db.js";

const dataFile = fileURLToPath(new URL("../data/menu.json", import.meta.url));
const { items } = JSON.parse(await readFile(dataFile, "utf8"));

try {
  await database.transaction(async (connection) => {
    for (const item of items) {
      await connection.query(
        `INSERT INTO \`menu_items\`
          (\`id\`, \`name\`, \`description\`, \`priceCents\`, \`tag\`, \`category\`,
           \`itemType\`, \`image\`, \`canColor\`, \`canAccent\`)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           \`name\` = VALUES(\`name\`),
           \`description\` = VALUES(\`description\`),
           \`priceCents\` = VALUES(\`priceCents\`),
           \`tag\` = VALUES(\`tag\`),
           \`category\` = VALUES(\`category\`),
           \`itemType\` = VALUES(\`itemType\`),
           \`image\` = VALUES(\`image\`),
           \`canColor\` = VALUES(\`canColor\`),
           \`canAccent\` = VALUES(\`canAccent\`)`,
        [
          item.id,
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
    }
  });

  console.log(`[seed] menu items: ${items.length}`);
} catch (error) {
  console.error(`[seed] failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await database.close();
}
