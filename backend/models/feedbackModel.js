import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    type: { type: String, required: true, enum: ['Suggestion', 'Comment', 'Complaint'] },
    message: { type: String, required: true },
    adminReply: { type: String, default: null }, // Stores the admin's reply
    date: { type: Number, required: true }, // Timestamp of submission
    status: { type: String, default: 'Pending' } // Status of the feedback
})

const feedbackModel = mongoose.models.feedback || mongoose.model('feedback', feedbackSchema);

export default feedbackModel;
