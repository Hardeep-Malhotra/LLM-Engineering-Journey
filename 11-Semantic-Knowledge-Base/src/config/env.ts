
import dotenv from "dotenv";

dotenv.config();

const nodeEnv = process.env.NODE_ENV || "development";
const port = Number(process.env.PORT || 5000);
const mongoUri = process.env.MONGODB_URI;
const openaiApiKey = process.env.OPENAI_API_KEY;

if (!mongoUri) {
  throw new Error("MONGODB_URI is missing in .env file");
}

if (!mongoUri.startsWith("mongodb")) {
  throw new Error("Invalid MongoDB connection string");
}

if (!openaiApiKey) {
  throw new Error("OPENAI_API_KEY is missing in .env file");
}

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  throw new Error("Invalid PORT configuration");
}

export const env = {
  NODE_ENV: nodeEnv,
  PORT: port,
  MONGODB_URI: mongoUri,
  OPENAI_API_KEY: openaiApiKey,
};
