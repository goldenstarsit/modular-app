import type { Module, ModuleContext } from "./Module.js";

export class ModuleLoader {
  private readonly modules = new Map<string, Module>();

  register(module: Module): void {
    if (this.modules.has(module.name)) {
      throw new Error(`Module already registered: ${module.name}`);
    }

    this.modules.set(module.name, module);
  }

  async initialize(context: ModuleContext): Promise<void> {
    for (const module of this.resolveInitializationOrder()) {
      await module.initialize(context);
    }
  }

  async shutdown(context: ModuleContext): Promise<void> {
    const modules = this.resolveInitializationOrder().reverse();

    for (const module of modules) {
      await module.shutdown(context);
    }
  }

  getModules(): Module[] {
    return [...this.modules.values()];
  }

  private resolveInitializationOrder(): Module[] {
    const resolved: Module[] = [];
    const visiting = new Set<string>();
    const visited = new Set<string>();

    const visit = (module: Module): void => {
      if (visited.has(module.name)) return;

      if (visiting.has(module.name)) {
        throw new Error(
          `Circular module dependency detected: ${module.name}`
        );
      }

      visiting.add(module.name);

      for (const dependency of module.dependencies ?? []) {
        const dependencyModule = this.modules.get(dependency);

        if (!dependencyModule) {
          throw new Error(
            `Module "${module.name}" requires missing module "${dependency}"`
          );
        }

        visit(dependencyModule);
      }

      visiting.delete(module.name);
      visited.add(module.name);
      resolved.push(module);
    };

    for (const module of this.modules.values()) {
      visit(module);
    }

    return resolved;
  }
}
