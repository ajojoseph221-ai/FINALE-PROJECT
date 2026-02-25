import mongoose from 'mongoose';
import 'dotenv/config';

const debugDB = async () => {
    const uri = process.env.MONGODB_URI;
    console.log("Testing connection to:", uri.replace(/:([^:@]+)@/, ':****@')); // Hide password in logs

    try {
        await mongoose.connect(`${uri}/e-commerce`, { serverSelectionTimeoutMS: 5000 });
        console.log("Successfully connected to Cloud DB!");
        process.exit(0);
    } catch (error) {
        console.error("Connection failed!");
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);
        console.error("Error code:", error.code);
        console.error("Error codeName:", error.codeName);
        if (error.cause) console.error("Cause:", error.cause);
        process.exit(1);
    }
}

debugDB();
