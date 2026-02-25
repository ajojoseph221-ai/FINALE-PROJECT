import mongoose from 'mongoose';

const testDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/test_db', { serverSelectionTimeoutMS: 2000 });
        console.log('Local MongoDB is running');
        process.exit(0);
    } catch (error) {
        console.log('Local MongoDB not found');
        process.exit(1);
    }
}

testDB();
