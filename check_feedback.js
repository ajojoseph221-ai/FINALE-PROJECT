
import mongoose from "mongoose";
import feedbackModel from "./backend/models/feedbackModel.js";
import 'dotenv/config';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB Connected");
    } catch (error) {
        console.log("DB Connection Error: ", error);
    }
}

const checkFeedback = async () => {
    await connectDB();
    const feedbacks = await feedbackModel.find({});
    console.log("Feedbacks found:", feedbacks.length);
    feedbacks.forEach(f => {
        console.log(`ID: ${f._id}, Type: '${f.type}', Message: ${f.message}`);
    });
    process.exit();
}

checkFeedback();
