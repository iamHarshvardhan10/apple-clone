import express from 'express'
import { createAccount, getUserDetails, login, sendOtp } from '../controllers/Auth.controllers.js';
import { isAuth } from '../middlewares/isAuthenticate.js';

const router = express.Router()

// SEND OTP
router.post('/send-otp', sendOtp)

// CREATE ACCOUNt 
router.post('/create-account', createAccount)

// LOGIN 
router.post('/login', login)

// USER DETAILS
router.get('/user-details', isAuth, getUserDetails)

export default router;