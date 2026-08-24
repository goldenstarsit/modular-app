import type { Database } from "./Database.js";
import { SQLiteDatabase } from "../../database/sqlite/SQLiteDatabase.js";

export type DatabaseConfig = {
  driver: "sqlite";
  filename: string;
};

export function createDatabase(
  config: DatabaseConfig
): Database {
  switch (config.driver) {
    case "sqlite":
      return new SQLiteDatabase(config.filename);

    default:
      throw new Error(
        `Unsupported database driver: ${config.driver}`
      );
  }
}
