import sqlite3 from "sqlite3";
import type { Database } from "../../core/database/Database.js";
import type { DatabaseParams } from "../../core/database/DatabaseTypes.js";

export class SQLiteDatabase implements Database {
  private db: sqlite3.Database | null = null;

  constructor(private readonly filename: string) {}

  async connect(): Promise<void> {
    if (this.db) return;

    this.db = await new Promise<sqlite3.Database>((resolve, reject) => {
      const database = new sqlite3.Database(this.filename, (error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(database);
      });
    });
  }

  async close(): Promise<void> {
    if (!this.db) return;

    const database = this.db;
    this.db = null;

    await new Promise<void>((resolve, reject) => {
      database.close((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });
  }

  async execute(
    sql: string,
    params: DatabaseParams = []
  ): Promise<{ changes: number; lastInsertId: number }> {
    await this.connect();

    if (!this.db) {
      throw new Error("Database is not connected");
    }

    return new Promise((resolve, reject) => {
      this.db!.run(sql, params, function (error) {
        if (error) {
          reject(error);
          return;
        }

        resolve({
          changes: this.changes,
          lastInsertId: this.lastID
        });
      });
    });
  }

  async query<T = unknown>(
    sql: string,
    params: DatabaseParams = []
  ): Promise<T[]> {
    await this.connect();

    if (!this.db) {
      throw new Error("Database is not connected");
    }

    return new Promise((resolve, reject) => {
      this.db!.all(sql, params, (error, rows) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(rows as T[]);
      });
    });
  }

  async transaction<T>(
    callback: (database: Database) => Promise<T>
  ): Promise<T> {
    await this.execute("BEGIN TRANSACTION");

    try {
      const result = await callback(this);
      await this.execute("COMMIT");
      return result;
    } catch (error) {
      await this.execute("ROLLBACK");
      throw error;
    }
  }
}
