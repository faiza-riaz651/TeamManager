import express from "express";
import { connectDb } from "./config/dbConnector.js";
import dotenv from "dotenv";
dotenv.config();
import path from "node:path";
import userRouter from "./routers/userRouter.js";
import "./middlewares/passport.js";
import cors from "cors";
import passport from "passport";
import session from "express-session";
import MongoStore from "connect-mongo";
import { fileURLToPath } from "url";
import teamRouter from "./routers/teamRouter.js";
import taskRouter from "./routers/taskRouters.js";

// making an express app
const app = express();

// setting up global middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  }),
);

// setting session from express-session
app.set("trust proxy", 1);

app.use(
  session({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.DB_URL,
      collectionName: "UserSession",
    }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    },
  }),
);

// setting  the  passport session strategy

app.use(passport.initialize());
app.use(passport.session());

// routers
app.use("/api/users", userRouter);
app.use("/api/teams", teamRouter);
app.use("/api/tasks", taskRouter);

//port from env
const port = process.env.PORT;

// connecting to DB
connectDb(process.env.DB_URL);

// global error handler
app.use((err, req, res, next) => {
  console.log(err.status, err.message, err);
  return res.send(err);
});

// listening to port ---->Live App
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
