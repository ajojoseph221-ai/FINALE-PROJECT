import mongoose from "mongoose";
import { MongoMemoryServer } from 'mongodb-memory-server';

const connectDB = async () => {

    mongoose.connection.on('connected', () => {
        console.log("DB Connected");
    })

    try {
        let uri = process.env.MONGODB_URI;
        let connected = false;

        if (uri) {
            console.log("Attempting to connect to Cloud DB...");
            try {
                // Increased timeout to 30s (default) to allow for slower connections
                await mongoose.connect(`${uri}/e-commerce`);
                connected = true;
                console.log("Connected to Cloud MongoDB");
            } catch (err) {
                console.log("Cloud DB connection failed. Reason:", err.message);
                console.log("Switching to Local Persistent Storage...");
            }
        }

        if (!connected) {
            // Configure persistent local storage
            const dbPath = './db-data';
            const mongod = await MongoMemoryServer.create({
                instance: {
                    dbPath: dbPath,
                    storageEngine: 'wiredTiger' // Use WiredTiger for persistence
                }
            });

            const localUri = mongod.getUri();
            console.log(`Local Persistent MongoDB started at: ${localUri}`);
            console.log(`Data is being saved to: ${dbPath}`);
            console.log("NOTE: Data will PERSIST even after server restart.");

            await mongoose.connect(localUri);
        }

    } catch (error) {
        console.error("Database connection failed:", error);
        throw error;
    }

}

export default connectDB;
