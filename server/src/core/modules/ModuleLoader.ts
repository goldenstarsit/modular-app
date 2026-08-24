import type { Module, ModuleContext } from "./Module.js";

export class ModuleLoader {
  private readonly modules: Module[] = [];

  register(module: Module): void {
    this.modules.push(module);
  }

  async initialize(context: ModuleContext): Promise<void> {
    for (const module of this.modules) {
      await module.initialize(context);
    }
  }

  async shutdown(context: ModuleContext): Promise<void> {
    for (const module of [...this.modules].reverse()) {
      await module.shutdown(context);
    }
  }

  getModules(): Module[] {
    return [...this.modules];
  }
}
