import { defineConfig } from "@prisma/config";
import dotenv from "dotenv";

// Garante que o arquivo .env seja lido
dotenv.config();

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
