import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware } from "@clerk/express";

import pingRoutes from "./routes/ping.js";

const app = express();
app.use(cors());
app.use(clerkMiddleware());

if (process.env.NODE_ENV === "development") {
  console.log("running in development mode");
  app.use("/ping", pingRoutes);
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
