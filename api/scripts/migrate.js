import { runMigrations } from "../src/database/migrator.js";

try {
  await runMigrations();
} catch (error) {
  console.error(`[migrate] failed: ${error.message}`);
  process.exit(1);
}
