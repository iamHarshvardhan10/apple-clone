import mongoose from "mongoose";

const homeSchema = new mongoose.Schema({
    banners: [
        {
            image: String,
            link: String
        }
    ],
});


const Home = mongoose.model('Home', homeSchema);
export default Home;

