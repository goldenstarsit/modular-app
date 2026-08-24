import type { Database } from "../database/Database.js";

export interface ModuleContext {
  database: Database;
}

export interface Module {
  name: string;
  version: string;

  initialize(context: ModuleContext): Promise<void>;

  shutdown(context: ModuleContext): Promise<void>;
}
