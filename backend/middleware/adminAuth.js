import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js';

const adminAuth = async (req, res, next) => {
    try {
        const { token } = req.headers
        if (!token) {
            return res.json({ success: false, message: 'Not Authorized Login Again' });
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);

        if (token_decode === process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            next()
        } else if (typeof token_decode === 'object' && token_decode.id) {
            const user = await userModel.findById(token_decode.id);
            if (user && user.role === 'admin') {
                next();
            } else {
                return res.json({ success: false, message: 'Not Authorized Login Again' });
            }
        } else {
            return res.json({ success: false, message: 'Not Authorized Login Again' });
        }
    } catch (error) {
        console.log("Admin Auth Error:", error)
        res.json({ success: false, message: error.message })
    }
}

export default adminAuth
