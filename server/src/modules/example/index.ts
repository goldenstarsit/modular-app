import type { Module, ModuleContext } from "../../core/modules/Module.js";

export class ExampleModule implements Module {
  readonly name = "example";
  readonly version = "1.0.0";

  async initialize(context: ModuleContext): Promise<void> {
    await context.database.execute(`
      CREATE TABLE IF NOT EXISTS example (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL
      )
    `);

    console.log(`Plugin loaded: ${this.name}@${this.version}`);
  }

  async shutdown(_context: ModuleContext): Promise<void> {
    console.log(`Plugin unloaded: ${this.name}`);
  }
}
