import express from 'express';
import { loginUser, registerUser, adminLogin, adminDashboard, registerAdmin, allUsers, deleteUser, addAddress, removeAddress, updateAddress, changePassword, getUserProfile, subscribeUser } from '../controllers/userController.js';
import adminAuth from '../middleware/adminAuth.js';
import authUser from '../middleware/auth.js';

const userRouter = express.Router();

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.post('/admin', adminLogin)
userRouter.get('/admin/dashboard', adminAuth, adminDashboard)
userRouter.post('/admin/register', adminAuth, registerAdmin)
userRouter.get('/list', adminAuth, allUsers)
userRouter.post('/remove', adminAuth, deleteUser)
userRouter.post('/add-address', authUser, addAddress)
userRouter.post('/remove-address', authUser, removeAddress)
userRouter.post('/update-address', authUser, updateAddress)
userRouter.post('/change-password', authUser, changePassword)
userRouter.get('/get-profile', authUser, getUserProfile)
userRouter.post('/subscribe', subscribeUser)

export default userRouter;
