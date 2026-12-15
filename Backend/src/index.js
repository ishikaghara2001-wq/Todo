import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// Todo Routes
import todoRoute from "./routes/todo.route.js";
import DbConnection from "./dbConnect/dbConnect.js";

dotenv.config({
  path: "./.env",
});

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Automatically removes any trailing slash from FRONTEND_BASE_URL
const allowedOrigin = process.env.FRONTEND_BASE_URL?.replace(/\/$/, "");

app.use(cors({
  origin: allowedOrigin,
  methods: ["POST", "DELETE", "PUT", "PATCH", "GET"],
}));

const port = process.env.PORT || 4000;

app.use("/api/v1/todo", todoRoute);

DbConnection();
app.listen(port, () => {
  console.log(`Server is running on port number ${port}`);
});
