
import mongoose from "mongoose";
import config from "./config.js";

const connectDB = async () => {
  try {
    await mongoose.connect(config.mongourl);
    console.log(" MongoDB Connected");
  } catch (err) {
    console.error(" MongoDB Connection Failed:", err.message);
  }
};
export default connectDB;
