import mongoose from "mongoose";
import dotenv from "dotenv";


dotenv.config({
  path: "./.env"
})

const DbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URI);
    console.log(`Database Connected Successfully`);
  } catch (error) {
    console.error("Failed to connect to DB", error);
  }
};

export default DbConnection;