import "dotenv/config";
import { defineConfig, env } from "prisma/config";

const useSqlite = env("USE_SQLITE") === "true";

const path = useSqlite ? "prisma-sqlite" : "prisma";

export default defineConfig({
  schema: `${path}/schema.prisma`,
  migrations: {
    path: `${path}/migrations`,
  },
  engine: "classic",
  datasource: {
    url: env(useSqlite ? "SQLITE_DATABASE_URL" : "DATABASE_URL"),
  },
});
