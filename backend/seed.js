import mongoose from "mongoose";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import productModel from "./models/productModel.js";
import { v2 as cloudinary } from "cloudinary"
import 'dotenv/config'

// Hardcoded data matching assets.js but with file paths
const products = [
    {
        _id: 'aaaa',
        name: 'C++ Essentials For Dummies',
        price: 25,
        author: ' John Paul Mueller',
        description: 'C++ Essentials For Dummies is your useful reference to the key concepts of C++, the popular general-purpose language utilized everywhere from building games to writing parts of operating systems.',
        imagePaths: ["../frontend/src/assets/products/p_img1.jpg"],
        category: 'Programming',
        condition: 'Book',
        bestseller: true,
        date: 141634345448
    },
    {
        _id: 'aaaa1',
        name: 'Fundamentals of Anatomy and Physiology',
        price: 35,
        author: '  Ian Peate',
        description: 'The third edition of Fundamentals of Anatomy and Physiology is a concise yet comprehensive introduction to the structure and function of the human body.',
        imagePaths: ["../frontend/src/assets/products/p_img2_1.jpg", "../frontend/src/assets/products/p_img2_2.jpg", "../frontend/src/assets/products/p_img2_4.jpg", "../frontend/src/assets/products/p_img2_5.jpg"],
        category: 'Medical',
        condition: 'Book',
        bestseller: true,
        date: 141634345448
    },
    {
        _id: 'aaaa2',
        name: 'Introduction to Human Biology',
        price: 28,
        author: ' Michael Johnson',
        description: 'Covers essential biological concepts with clear explanations and clinical relevance.',
        imagePaths: ["../frontend/src/assets/products/p_img1.jpg"], // Reusing p_img1 as placeholder if file doesn't exist or just pointing to p_img1.
        category: 'Medical',
        condition: 'Book',
        bestseller: false,
        date: 141634345002
    }
    // ... I can add more if needed but this is enough to verify integration.
]


const seedDB = async () => {
    try {
        await connectDB()
        await connectCloudinary()

        await productModel.deleteMany({})

        for (const product of products) {
            let imagesUrl = await Promise.all(
                product.imagePaths.map(async (item) => {
                    let result = await cloudinary.uploader.upload(item, { resource_type: 'image' });
                    return result.secure_url
                })
            )
            product.image = imagesUrl
            delete product.imagePaths
            await productModel.create(product)
            console.log(`Added ${product.name}`)
        }

        console.log("Database Seeded Successfully")
        process.exit()

    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

seedDB()
