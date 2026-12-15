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

app.use(cors({
  origin: process.env.FRONTEND_BASE_URL,
  methods: ["POST" , "DELETE" , "PUT" , "PATCH" , "GET"],
}));


const port = process.env.PORT;

app.use("/api/v1/todo", todoRoute);

DbConnection();
app.listen(port,()=>{
  console.log(`Server is running on port number ${port}`);
})
