import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        requried: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        enum: ['User', 'Admin'],
        default: 'User'
    },
    profileDetails: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Profile'
    },
    image: {
        type: String
    },
    token: {
        type: String
    },
    resetPasswordExpires: {
        type: Date
    }
}, { timestamps: true })


const User = mongoose.model('User', userSchema)

export default User;