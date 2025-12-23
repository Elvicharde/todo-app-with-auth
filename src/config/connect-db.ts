import mongoose from "mongoose";

const connectDB = async (
  credentials: string,
  options: Record<string, string> = {}
) => {
  try {
    await mongoose.connect(credentials, options);
    console.log("\nSuccessfully connected to the database");
  } catch (error) {
    console.error("Error connecting to Database:", error.message);
    process.exit(1);
  }
};

export default connectDB;
