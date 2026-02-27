import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import routes from "./routes/index.js";

const app = express();

// Connect to DB
connectDB();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}))

// Routes
app.use("/api", routes);

// Live Check
app.get("/", (req, res) => {
  res.send("Welcome to The Dream Gallery Server");
});


export default app