import express from 'express'
import dotnev from 'dotenv'
dotnev.config()
import cors from 'cors'
import cookieParser from 'cookie-parser'
import dbConnection from './config/db.js'
import fileUpload from 'express-fileupload'
import homeRouter from './routes/cms.routes.js'
import authRouter from './routes/auth.route.js'
import categoryRouter from './routes/category.route.js'
import cloudinaryConnect from './config/cloudinary.js'


const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCh']
}))

app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: '/tmp/'
}));


app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Server is running',
        success: true
    })
})

app.use('/api/home', homeRouter)
app.use('/api/auth', authRouter)
app.use('/api/categories', categoryRouter)

const PORT = 8080
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
    dbConnection()
    cloudinaryConnect()
}) 