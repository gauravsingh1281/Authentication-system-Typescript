import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import * as env from "./constants/env.constants";
import connectDb from "./config/db.config";
import cookieParser from "cookie-parser";
import errorHandler from "./middlewares/errorHandler.middleware";
import { OK } from "./constants/httpStatusCode.constants";
import authRoutes from "./routes/auth.routes";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(cookieParser());

// health check route
app.get("/health", (req: Request, res: Response, next: NextFunction) => {
  res.status(OK).json({ message: "Server is running" });
});
app.use("/auth", authRoutes);

app.use(errorHandler);
app.listen(env.PORT, async () => {
  console.log(`Server started listening on port - ${env.PORT}`);
  await connectDb();
});
