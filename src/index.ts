import express, { type Request, type Response } from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;

app.get("/ping", (req: Request, res: Response) => {
  res.json({ message: "pong" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
