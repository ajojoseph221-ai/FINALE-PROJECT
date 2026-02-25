import validator from "validator";
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'
import userModel from "../models/userModel.js";
import productModel from "../models/productModel.js";
import orderModel from "../models/orderModel.js";

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)
}

// Route for user login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User does not exist" })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            const token = createToken(user._id)
            res.json({ success: true, token })
        }
        else {
            res.json({ success: false, message: "Invalid credentials" })
        }

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Route for user register
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // checking user already exists or not
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists" })
        }

        // validating email format & strong password
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" })
        }
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" })
        }

        // hashing user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        })

        const user = await newUser.save()

        const token = createToken(user._id)

        res.json({ success: true, token })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Route for admin login
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET);
            res.json({ success: true, token })
        } else {
            const user = await userModel.findOne({ email });
            if (user && user.role === 'admin') {
                const isMatch = await bcrypt.compare(password, user.password);
                if (isMatch) {
                    const token = createToken(user._id);
                    res.json({ success: true, token });
                } else {
                    res.json({ success: false, message: "Invalid credentials" });
                }
            } else {
                res.json({ success: false, message: "Invalid credentials" })
            }
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Route for admin dashboard data
const adminDashboard = async (req, res) => {
    try {
        const users = await userModel.countDocuments({});
        const products = await productModel.countDocuments({});
        const orders = await orderModel.countDocuments({});

        const allOrders = await orderModel.find({});
        const totalRevenue = allOrders.reduce((acc, order) => acc + order.amount, 0);

        // Calculate last month revenue
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        const lastMonthRevenue = allOrders
            .filter(order => new Date(order.date) >= oneMonthAgo)
            .reduce((acc, order) => acc + order.amount, 0);

        res.json({ success: true, users, products, orders, totalRevenue, lastMonthRevenue })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Route for registering a new admin
const registerAdmin = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // checking user already exists or not
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists" })
        }

        // validating email format & strong password
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" })
        }
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" })
        }

        // hashing user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new userModel({
            name,
            email,
            password: hashedPassword,
            role: 'admin'
        })

        const user = await newUser.save()
        const token = createToken(user._id)
        res.json({ success: true, token })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Route to get all users data
const allUsers = async (req, res) => {
    try {
        const users = await userModel.find({});
        res.json({ success: true, users })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Route to delete a user
const deleteUser = async (req, res) => {
    try {
        const { id } = req.body;
        const user = await userModel.findByIdAndDelete(id);
        if (user) {
            res.json({ success: true, message: "User Deleted" })
        } else {
            res.json({ success: false, message: "User not found" })
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Add address to user profile
const addAddress = async (req, res) => {
    try {
        const { userId, address } = req.body;
        const userData = await userModel.findById(userId);
        let addresses = userData.addresses;
        addresses.push(address);
        await userModel.findByIdAndUpdate(userId, { addresses });
        res.json({ success: true, message: "Address added" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Update existing address at specific index
const updateAddress = async (req, res) => {
    try {
        const { userId, address, index } = req.body;
        const userData = await userModel.findById(userId);
        let addresses = userData.addresses;
        addresses[index] = address;
        await userModel.findByIdAndUpdate(userId, { addresses });
        res.json({ success: true, message: "Address updated" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Remove address from user profile
const removeAddress = async (req, res) => {
    try {
        const { userId, index } = req.body;
        const userData = await userModel.findById(userId);
        let addresses = userData.addresses;
        addresses.splice(index, 1);
        await userModel.findByIdAndUpdate(userId, { addresses });
        res.json({ success: true, message: "Address removed" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Change user password
const changePassword = async (req, res) => {
    try {
        const { userId, oldPassword, newPassword } = req.body;
        const user = await userModel.findById(userId);

        // Verify old password
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Incorrect old password" })
        }

        // Validate new password strength
        if (newPassword.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" })
        }

        // Hash new password and update
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        await userModel.findByIdAndUpdate(userId, { password: hashedPassword });
        res.json({ success: true, message: "Password updated" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Subscribe user to newsletter
const subscribeUser = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User not found" })
        }

        await userModel.findByIdAndUpdate(user._id, { isSubscribed: true });
        res.json({ success: true, message: "Subscribed successfully" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// Fetch user profile data (excluding password) and check for first order eligibility
const getUserProfile = async (req, res) => {
    try {
        const { userId } = req.body;
        const userData = await userModel.findById(userId).select('-password');

        // Check if user has placed any orders
        const ordersCount = await orderModel.countDocuments({ userId });
        const isFirstOrder = ordersCount === 0;

        res.json({ success: true, userData, isFirstOrder })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

export { loginUser, registerUser, adminLogin, adminDashboard, registerAdmin, allUsers, deleteUser, addAddress, removeAddress, updateAddress, changePassword, getUserProfile, subscribeUser }
