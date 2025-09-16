import mongoose from "mongoose";

export const connectDb = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            dbName: "musixly",
        });
      console.log("connected to mongodb");   
    } catch(err) {
        console.log("error is " + err);
    }
}