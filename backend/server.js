import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import feedbackRouter from './routes/feedbackRoute.js';

// App Config
const app = express();
const port = process.env.PORT || 4000;

// Connect to Database and Cloudinary
(async () => {
    try {
        await connectDB();
        await connectCloudinary();
    } catch (error) {
        console.error("Startup Warning: Database/Cloudinary connection failed (Server will still start):", error.message);
    }
})();

// Middlewares
app.use(express.json());
app.use(cors()); // Allow all origins

// Request Logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// API Endpoints
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);
app.use('/api/feedback', feedbackRouter);

app.get('/', (req, res) => {
    res.send("API Working");
});

app.get('/ping', (req, res) => {
    res.send("pong");
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(port, () => console.log('Server started on PORT : ' + port));
