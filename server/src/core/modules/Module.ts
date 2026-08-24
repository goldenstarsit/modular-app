import type { Database } from "../database/Database.js";
import type { ModuleManifest } from "./ModuleManifest.js";

export interface ModuleContext {
  database: Database;
}

export interface Module extends ModuleManifest {
  initialize(context: ModuleContext): Promise<void>;

  shutdown(context: ModuleContext): Promise<void>;
}
