import mongoose from "mongoose";
import * as env from "../constants/env.constants";
const connectDb = async () => {
  try {
    const connectedDb = await mongoose.connect(env.MONGODB_URI);
    console.log(`Mongodb connected at ${connectedDb.connection.host}`);
  } catch (error: any) {
    console.log(`Mongodb failed to connect due to error - ${error.message}`);
    process.exit(1);
  }
};

export default connectDb;
