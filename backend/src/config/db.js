import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connect successfully");
  } catch (error) {
    console.error("Error connecting to mongoDB", error);
  }
};

export default connectDB;
