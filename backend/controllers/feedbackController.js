import feedbackModel from "../models/feedbackModel.js";

// Add new feedback
const addFeedback = async (req, res) => {
    try {
        const { name, email, type, message } = req.body;

        const feedbackData = {
            name,
            email,
            type,
            message,
            date: Date.now()
        }

        const newFeedback = new feedbackModel(feedbackData);
        await newFeedback.save();

        res.json({ success: true, message: "Feedback Submitted Successfully" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// List all feedback
const listFeedback = async (req, res) => {
    try {
        const feedback = await feedbackModel.find({});
        res.json({ success: true, feedback })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Admin reply to feedback
const replyFeedback = async (req, res) => {
    try {
        const { feedbackId, reply } = req.body;

        await feedbackModel.findByIdAndUpdate(feedbackId, { adminReply: reply, status: 'Replied' });
        res.json({ success: true, message: "Reply Sent" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Delete feedback
const removeFeedback = async (req, res) => {
    try {
        const { id } = req.body;
        await feedbackModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Feedback Removed" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

export { addFeedback, listFeedback, replyFeedback, removeFeedback }
