import dotenv from "dotenv";
dotenv.config();
import express, { Request, Response } from "express";
import * as env from "./constants/env";
import connectDb from "./config/db.config";
const app = express();
const port = env.PORT;

app.get("/", (req: Request, res: Response) => {
  res.send("hello");
});
app.get("/hw", (req: Request, res: Response) => {
  res.send("hellod");
});

app.listen(port, async () => {
  console.log(`Server started listening on port - ${port}`);
  await connectDb();
});
