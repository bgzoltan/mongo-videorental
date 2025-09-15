import mongoose from "mongoose";
import app from "./app.js";
import dotenv from "dotenv";
import { prod } from "./prod.js";
import { isPortFree } from "./utility/portCheck.js";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 3000;

prod(app);

const startServer = async () => {
  const isFree = await isPortFree(PORT);
  try {
    await mongoose.connect(MONGO_URI);
    console.log("--- Server is connected to Mongo database. ---");
  } catch (err) {
    console.error("❌ Failed to start server:", err.message);
    process.exit(1);
  }
};

startServer();

export { app };
