import express from "express";
import cors from "cors";
import morgan from "morgan";
import StudentRoutes from "./routes/StudentRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// morgan middleware
app.use(morgan("dev"));

// students routes
app.use("/api/students", StudentRoutes);

app.get("/", (req, res) => {
  res.send(`Welcome to ${process.env.APP_NAME}`);
  console.log(`Welcome to ${process.env.APP_NAME}`);
});

export default app;
