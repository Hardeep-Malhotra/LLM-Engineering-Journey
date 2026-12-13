import dotenv from "dotenv";

dotenv.config();

const nodeEnv = process.env.NODE_ENV || "development";
const port = Number(process.env.PORT || 5000);
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("MONGODB_URI is missing in .env file");
}

if (!mongoUri.startsWith("mongodb")) {
  throw new Error("Invalid MongoDB connection string");
}

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  throw new Error("Invalid PORT configuration");
}

export const env = {
  NODE_ENV: nodeEnv,
  PORT: port,
  MONGODB_URI: mongoUri,
};
