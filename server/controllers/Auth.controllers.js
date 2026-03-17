
import OTP from "../models/OTP.model.js";
import User from "../models/User.model.js";

import otpGenerator from 'otp-generator'
import Profile from "../models/Profile.model.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;

        const checkUserPresent = await User.findOne({ email })
        if (checkUserPresent) {
            return res.status(401).json({
                message: "User already registered",
                success: false
            })
        }

        var otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        })

        const result = await OTP.findOne({ otp: otp })

        console.log("Result is Generate OTP Func")
        console.log("OTP", otp)
        console.log("Result", result)
        while (result) {
            otp = otpGenerator.generate(6, {
                upperCaseAlphabets: false,
            })
        }
        const otpPayload = { email, otp }
        const otpBody = await OTP.create(otpPayload)
        console.log("OTP Body", otpBody)
        res.status(200).json({
            success: true,
            message: `OTP Sent Successfully`,
            otp,
        })

    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            success: false,
            error: error.message
        })
    }
}


export const createAccount = async (req, res) => {
    try {
        const { userName, email, password, role, otp } = req.body;

        if (!userName || !email || !password || !role || !otp) {
            return res.status(404).json({
                message: 'All Fields are Required',
                success: false
            })
        }

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({
                message: 'User Already Exist! Please Login To Continue',
                success: false
            })
        }

        // Find the most recent OTP for the email
        const response = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1);
        console.log(response);
        if (response.length === 0) {
            // OTP not found for the email
            return res.status(400).json({
                success: false,
                message: "The OTP is not valid",
            });
        } else if (otp !== response[0].otp) {
            // Invalid OTP
            return res.status(400).json({
                success: false,
                message: "The OTP is not valid",
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create the Additional Profile For User
        const profileDetails = await Profile.create({
            fullName: null,
            phone: null,
            street: null,
            city: null,
            state: null,
            country: null,
            pinCode: null,
        });


        const user = await User.create({
            userName,
            email,
            password: hashedPassword,
            role,
            profileDetails: profileDetails._id,
            image: `https://api.dicebear.com/5.x/initials/svg?seed=${userName}`
        })

        return res.status(200).json({
            success: true,
            user,
            message: "User registered successfully",
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            success: false,
            error: error.message
        })
    }
}


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if email or password is missing
        if (!email || !password) {
            // Return 400 Bad Request status code with error message
            return res.status(400).json({
                success: false,
                message: `Please Fill up All the Required Fields`,
            });
        }

        // Find user with provided email
        const user = await User.findOne({ email }).populate("profileDetails");
        // If user not found with provided email
        if (!user) {
            // Return 401 Unauthorized status code with error message
            return res.status(401).json({
                success: false,
                message: `User is not Registered with Us Please SignUp to Continue`,
            });
        }
        // Generate JWT token and Compare Password
        if (await bcrypt.compare(password, user.password)) {
            const token = jwt.sign(
                { email: user.email, id: user._id, role: user.role },
                process.env.JWT_SECRET,
                {
                    expiresIn: "24h",
                }
            );

            // Save token to user document in database
            user.token = token;
            user.password = undefined;
            // Set cookie for token and return success response
            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true,
            };
            res.cookie("token", token, options).status(200).json({
                success: true,
                token,
                user,
                message: `User Login Success`,
            });
        } else {
            return res.status(401).json({
                success: false,
                message: `Password is incorrect`,
            });
        }


    } catch (error) {
        console.error(error);
        // Return 500 Internal Server Error status code with error message
        return res.status(500).json({
            success: false,
            message: `Login Failure Please Try Again`,
            error: error.message
        });
    }
}

export const getUserDetails = async (req, res) => {
    try {
        const userId = req.user.id;

        if (!userId) {
            return res.status(401).json({
                message: 'User Id Not Found',
                success: false
            })
        }


        const userDetails = await User.findById(userId)

        return res.status(200).json({
            message: 'User Details Fetch Successfully',
            success: true,
            userDetails
        })
    } catch (error) {
        return res.status(500).json({
            message: 'Internal server Error',
            success: false,
            error: error.message
        })
    }

}