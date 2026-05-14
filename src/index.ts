import express, { type Request, type Response } from "express";
import cors from "cors";
import "dotenv/config";
import { clerkClient, clerkMiddleware, getAuth } from "@clerk/express";

const app = express();
app.use(cors());
app.use(clerkMiddleware());

const PORT = process.env.PORT || 3000;

app.get("/ping", (req: Request, res: Response) => {
  res.json({ message: "pong" });
});

app.get("/ping/whoami", async (req: Request, res) => {
  const { userId, isAuthenticated } = getAuth(req);

  if (!isAuthenticated) {
    return res.status(401).json({ message: "User not authenticated" });
  }

  const user = await clerkClient.users.getUser(userId);

  res.json({
    message: `Hello, ${user.firstName}! Your user ID is ${userId}.`,
    userDataFromClerk: user,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
