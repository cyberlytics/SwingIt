import dotenv from "dotenv";

// Load environment variables from .env files
// Read from both the current directory and the parent directory
// This allows the same code to be used in both with and without Docker
const envPaths = [
  ".env",
  "../.env"
];

dotenv.config({ path: envPaths });

const dbEnvironment = process.env.DB_ENVIRONMENT?.toUpperCase();

export const config = {
  db: {
    host: process.env[`${dbEnvironment}_DB_HOST`],
    user: process.env[`${dbEnvironment}_DB_USER`],
    password: process.env[`${dbEnvironment}_DB_PASSWORD`],
    name: process.env[`${dbEnvironment}_DB_NAME`],
    port: process.env[`${dbEnvironment}_DB_PORT`],
  },
  jwtSecret: process.env.JWT_SECRET,
  port: process.env.BACKEND_PORT
};