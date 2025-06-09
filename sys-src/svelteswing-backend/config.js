import dotenv from "dotenv";

// Load environment variables from .env files
// Read from both the current directory and the parent directory
// This allows the same code to be used in both with and without Docker
const envPaths = [
  ".env",
  "../.env"
];

dotenv.config({ path: envPaths });

export const config = {
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
    port: process.env.DB_PORT,
  },
  jwtSecret: process.env.JWT_SECRET,
  port: process.env.BACKEND_PORT
};