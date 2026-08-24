import type {
  DatabaseParams,
  ExecuteResult
} from "./DatabaseTypes.js";

export interface Database {
  connect(): Promise<void>;

  close(): Promise<void>;

  execute(
    sql: string,
    params?: DatabaseParams
  ): Promise<ExecuteResult>;

  query<T = unknown>(
    sql: string,
    params?: DatabaseParams
  ): Promise<T[]>;

  transaction<T>(
    callback: (database: Database) => Promise<T>
  ): Promise<T>;
}
