import express from 'express';
import { addFeedback, listFeedback, replyFeedback, removeFeedback } from '../controllers/feedbackController.js';
import adminAuth from '../middleware/adminAuth.js';

const feedbackRouter = express.Router();

feedbackRouter.post('/add', addFeedback);
feedbackRouter.get('/list', listFeedback);
feedbackRouter.post('/reply', adminAuth, replyFeedback); // Admin only
feedbackRouter.post('/remove', adminAuth, removeFeedback); // Admin only

export default feedbackRouter;
