import mongoose from "mongoose";
export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTION_STRING);

        console.log("Kết nối DB thành công");
    } 
    catch (error) {
        console.error("Kết nối DB thất bại");
        process.exit(1);
    }
};