import "dotenv/config";
import { ApiError } from "../errors/api-error.js";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import mariadb from "mariadb";

const migrationsDirectory = fileURLToPath(
  new URL("../../migrations", import.meta.url),
);
const databaseName = process.env.DB_NAME ?? "";

function connectionConfig(includeDatabase = true) {
  const config = {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true,
    ...(process.env.DB_SOCKET ? { socketPath: process.env.DB_SOCKET } : {}),
  };

  if (includeDatabase) {
    config.database = databaseName;
  }

  return config;
}

function validateConfig() {
  if (!process.env.DB_HOST || !process.env.DB_USER) {
    throw ApiError.unavailable("DB_HOST and DB_USER are required in api/.env.");
  }

  if (!databaseName) {
    throw ApiError.unavailable("DB_NAME is required in api/.env.");
  }

  if (!/^[A-Za-z0-9_]+$/.test(databaseName)) {
    throw ApiError.unavailable(
      "DB_NAME may only contain letters, numbers and underscores.",
    );
  }
}

async function connect(includeDatabase = true) {
  return mariadb.createConnection(connectionConfig(includeDatabase));
}

async function connectToDatabase() {
  try {
    return await connect(true);
  } catch (error) {
    if (error.code !== "ER_BAD_DB_ERROR") {
      throw error;
    }
  }

  const admin = await connect(false);

  try {
    await admin.query(
      `CREATE DATABASE IF NOT EXISTS \`${databaseName}\`
       CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );
    console.log(`[migrate] created database ${databaseName}`);
  } finally {
    await admin.end();
  }

  return connect(true);
}

function revisionFromFile(file) {
  const match = /^(\d+)[-_]/.exec(file);

  if (!match) {
    throw ApiError.internal(
      `Migration "${file}" must start with a sequential number, for example 001-...sql.`,
    );
  }

  return Number(match[1]);
}

async function migrationFiles() {
  const entries = await readdir(migrationsDirectory, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".sql"))
    .map((entry) => ({
      name: entry.name,
      revision: revisionFromFile(entry.name),
    }))
    .sort((left, right) => left.revision - right.revision);

  for (let index = 1; index < files.length; index += 1) {
    if (files[index - 1].revision === files[index].revision) {
      throw ApiError.internal(
        `Duplicate migration revision ${files[index].revision}: ${files[index - 1].name} and ${files[index].name}`,
      );
    }
  }

  return files;
}

async function ensureRevisionTable(connection) {
  await connection.query(`
    CREATE TABLE IF NOT EXISTS \`revision\` (
      \`id\` TINYINT NOT NULL,
      \`revision\` INT NOT NULL DEFAULT 0,
      \`updated_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (\`id\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const rows = await connection.query(
    "SELECT `revision` FROM `revision` WHERE `id` = 1",
  );

  if (rows.length > 0) {
    return rows[0].revision;
  }

  let initialRevision = 0;
  const legacyTables = await connection.query(
    "SHOW TABLES LIKE 'schema_migrations'",
  );

  if (legacyTables.length > 0) {
    const applied = await connection.query(
      "SELECT `name` FROM `schema_migrations`",
    );

    initialRevision = applied.reduce((highest, row) => {
      const match = /^(\d+)[-_]/.exec(String(row.name));
      return match ? Math.max(highest, Number(match[1])) : highest;
    }, 0);

    if (initialRevision > 0) {
      console.log(
        `[migrate] initialized revision ${initialRevision} from schema_migrations`,
      );
    }
  }

  await connection.query(
    "INSERT INTO `revision` (`id`, `revision`) VALUES (1, ?)",
    [initialRevision],
  );

  return initialRevision;
}

async function applyMigrations(connection, currentRevision) {
  const files = await migrationFiles();
  const pending = files.filter((file) => file.revision > currentRevision);

  if (pending.length === 0) {
    console.log(`[migrate] database is up to date at revision ${currentRevision}`);
    return;
  }

  let revision = currentRevision;

  for (const migration of pending) {
    if (migration.revision !== revision + 1) {
      throw ApiError.internal(
        `Missing migration ${revision + 1} before ${migration.name}.`,
      );
    }

    const sql = await readFile(
      join(migrationsDirectory, migration.name),
      "utf8",
    );

    if (!sql.trim()) {
      throw ApiError.internal(`Migration ${migration.name} is empty.`);
    }

    await connection.query(sql);

    revision += 1;
    await connection.query(
      "UPDATE `revision` SET `revision` = ? WHERE `id` = 1",
      [revision],
    );
    console.log(`[migrate] applied ${migration.name} (revision ${revision})`);
  }
}

export async function runMigrations() {
  validateConfig();

  const connection = await connectToDatabase();

  try {
    const revision = await ensureRevisionTable(connection);
    await applyMigrations(connection, revision);
  } finally {
    await connection.end();
  }
}
