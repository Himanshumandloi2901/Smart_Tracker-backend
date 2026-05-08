import mongoose from "mongoose";

import { env }
   from "./env";

export const connectDB = async () => {

   try {

      await mongoose.connect(
         env.MONGODB_URI
      );

      console.log(
         "MongoDB Connected"
      );

   } catch (error) {

      console.log(
         "MongoDB Connection Error",
         error
      );

      process.exit(1);
   }
};