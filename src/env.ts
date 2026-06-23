import { config } from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const envPath = resolve(dirname(fileURLToPath(import.meta.url)), "../.env");

config({ path: envPath });

const getEnv = (key: string, fallback: string): string => {
  const value = process.env[key];
  return value === undefined || value === "" ? fallback : value;
};

export const dbConfig = {
  host: getEnv("DB_HOST", "localhost"),
  user: getEnv("DB_USER", "root"),
  password: process.env.DB_PASSWORD ?? "",
  database: getEnv("DB_NAME", "agama"),
  port: Number(getEnv("DB_PORT", "3306")),
};

export const publicDbConfig = {
  host: dbConfig.host,
  user: dbConfig.user,
  database: dbConfig.database,
  port: dbConfig.port,
};

export const adminAuthConfig = {
  username: getEnv("ADMIN_USERNAME", "admin"),
  password: getEnv("ADMIN_PASSWORD", "admin123"),
  displayName: getEnv("ADMIN_DISPLAY_NAME", "Super Administrator"),
};
