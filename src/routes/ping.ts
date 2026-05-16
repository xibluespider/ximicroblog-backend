import express, { type Request, type Response } from "express";
import { clerkClient, getAuth } from "@clerk/express";

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
  res.json({ message: "pong" });
});

router.get("/whoami", async (req: Request, res) => {
  const { userId, isAuthenticated } = getAuth(req);

  if (!isAuthenticated) {
    return res.status(401).json({ message: "User not authenticated" });
  }

  const user = await clerkClient.users.getUser(userId);
  const { firstName, lastName, fullName, emailAddresses } = user;

  res.json({
    firstName,
    lastName,
    fullName,
    email: emailAddresses[0]?.emailAddress,
  });
});

export default router;
