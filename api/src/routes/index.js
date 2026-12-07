import express from "express";
import adminRouter from "./admin-router.js";
import authRouter from "./auth-router.js";
import favoriteRouter from "./favorite-router.js";
import menuRouter from "./menu-router.js";
import orderRouter from "./order-router.js";
import restaurantSettingsRouter from "./restaurant-settings-router.js";

const apiRouter = express.Router();

apiRouter.get("/", (req, res) => {
  res.json({ message: "Hauska Pizza API v1" });
});

apiRouter.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/menu", menuRouter);
apiRouter.use("/favorites", favoriteRouter);
apiRouter.use("/orders", orderRouter);
apiRouter.use("/admin", adminRouter);
apiRouter.use("/settings", restaurantSettingsRouter);

export default apiRouter;
