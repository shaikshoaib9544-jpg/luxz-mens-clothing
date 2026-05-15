import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// ---------------------------------------------------------------
// Prisma 7 Config — Luxz Men's Clothing
// The datasource URL is now managed here, not in schema.prisma
// ---------------------------------------------------------------

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: env("DATABASE_URL"),
  },
});
