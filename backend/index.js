import express from "express";
import { connectDb } from "./config/dbConnector.js";
import dotenv from "dotenv";
dotenv.config();
import path from "node:path";
import cors from "cors";
import { fileURLToPath } from "url";

// making an express app
const app = express();

// setting up global middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "https://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  }),
);

//port from env
const port = process.env.PORT;

// connecting to DB
connectDb(process.env.DB_URL);

// routing

// global error handler
app.use((err, req, res, next) => {
  console.log(err.status, err.message);
  return res.send(err);
});

// listening to port ---->Live App
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
