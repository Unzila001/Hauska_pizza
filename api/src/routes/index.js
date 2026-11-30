import express from "express";
import authRouter from "./auth-router.js";

const apiRouter = express.Router();

apiRouter.get("/", (req, res) => {
  res.json({ message: "Hauska Pizza API v1" });
});

apiRouter.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

apiRouter.use("/auth", authRouter);

export default apiRouter;
