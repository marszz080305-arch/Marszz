import mysql from "mysql2/promise";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { dbConfig } from "./env";

const splitSqlStatements = (sql: string) =>
  sql
    .split(";")
    .map(statement => statement.trim())
    .filter(Boolean);

const migrate = async () => {
  const connection = await mysql.createConnection({
    host: dbConfig.host,
    user: dbConfig.user,
    password: dbConfig.password,
    port: dbConfig.port,
    multipleStatements: false,
  });

  try {
    const schema = await readFile(resolve(process.cwd(), "schema.sql"), "utf8");

    for (const statement of splitSqlStatements(schema)) {
      try {
        await connection.query(statement);
      } catch (error) {
        const dbError = error as { code?: string; message?: string };

        if (dbError.code === "ER_DUP_KEYNAME") {
          continue;
        }

        throw error;
      }
    }

    await connection.query("USE agama");
    await connection.query("ALTER TABLE houses_of_worship MODIFY image_url LONGTEXT");
    await connection.query("ALTER TABLE religious_schools MODIFY image_url LONGTEXT");
    await connection.query("ALTER TABLE news_items MODIFY image_url LONGTEXT");

    console.log("Migration complete: database agama siap dipakai.");
  } finally {
    await connection.end();
  }
};

migrate().catch(error => {
  console.error("Migration failed:", error);
  process.exit(1);
});
