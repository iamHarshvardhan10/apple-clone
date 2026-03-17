import mongoose from "mongoose";


const profileSchema = new mongoose.Schema({
    fullName: {
        type: String,
    },
    phone: {
        type: String,
    },
    street: {
        type: String
    },
    city: {
        type: String
    },
    state: {
        type: String
    },
    country: {
        type: String
    },
    pinCode: {
        type: String
    }
})

const Profile = mongoose.model('Profile', profileSchema)

export default Profile;