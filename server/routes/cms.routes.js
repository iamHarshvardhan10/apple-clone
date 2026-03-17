import express from 'express'
import { getHomeBanners, homeBanners } from '../controllers/Home.controllers.js'

const router = express.Router()


// router.get('/get-banners', (req, res) => {
//     return res.status(200).json({
//         message: 'Banners are getting correctly',
//         success: true
//     })
// })

router.post('/banners', homeBanners)

router.get('/get-banners', getHomeBanners)

export default router; 