import "dotenv/config";
import cors from "cors";
import express from "express";
import path from "node:path";
import { createDatabase } from "./core/database/DatabaseFactory.js";
import { ModuleLoader } from "./core/modules/ModuleLoader.js";
import { ExampleModule } from "./modules/example/index.js";

const app = express();

app.use(cors());
app.use(express.json());

const database = createDatabase({
  driver: "sqlite",
  filename:
    process.env.DATABASE_FILE ??
    path.join(process.cwd(), "data", "app.db")
});

const moduleLoader = new ModuleLoader();

moduleLoader.register(new ExampleModule());

app.get("/health", async (_request, response) => {
  try {
    await database.query("SELECT 1 AS ok");

    response.json({
      status: "ok",
      database: "sqlite",
      modules: moduleLoader.getModules().map((module) => ({
        name: module.name,
        version: module.version
      }))
    });
  } catch (error) {
    response.status(500).json({
      status: "error",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

async function start(): Promise<void> {
  await database.connect();
  await moduleLoader.initialize({ database });

  const port = Number(process.env.PORT ?? 3000);

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
    console.log("Database: sqlite");
  });
}

async function shutdown(): Promise<void> {
  await moduleLoader.shutdown({ database });
  await database.close();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
