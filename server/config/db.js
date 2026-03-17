import mongoose from 'mongoose';


const dbConnection = async () => {
    await mongoose.connect(process.env.MONGODB_URL).then(() => {
        console.log('Mongdb connected successfully')
    }).catch((error) => {
        console.log(error.message)
        process.exit(1)
    })
}

export default dbConnection;


// harshvardhan_db_user
// 5sHfqoPpLFMSXsuh