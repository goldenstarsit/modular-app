export interface Database {
  connect(): Promise<void>;
  close(): Promise<void>;

  execute(
    sql: string,
    params?: unknown[]
  ): Promise<{
    changes: number;
    lastInsertId: number;
  }>;

  query<T = unknown>(
    sql: string,
    params?: unknown[]
  ): Promise<T[]>;

  transaction<T>(
    callback: (database: Database) => Promise<T>
  ): Promise<T>;
}
