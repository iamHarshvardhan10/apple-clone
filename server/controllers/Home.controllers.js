// import uploadImageCloudinary from "../utils/imageUploader.js";

import Home from "../models/HomePage.model.js";
import uploadImageCloudinary from "../utils/imageUploader.js";

export const homeBanners = async (req, res) => {
    try {
        const { link } = req.body;
        const file = req.files?.image;

        // console.log('Link is attched', link)
        // console.log('image attched ', file)

        if (!link) {
            return res.status(404).json({
                message: 'Please provided the link for banner navigation'
            })
        }
        if (!file || !req.files?.image) {
            return res.status(404).json({
                message: 'Banners Images is not Found'
            })
        }

        const bannersImage = uploadImageCloudinary(
            file,
            process.env.FOLDER_NAME,
            1000,
            1000
        )

        // console.log('Check passed')
        // console.log(bannersImage)
        // console.log('check passed 1')

        let home = await Home.findOne()
        if (!home) {
            home = await Home.create({ banners: [] })
        }



        home.banners.push({
            image: (await bannersImage).secure_url,
            link: link
        })

        await home.save()

        return res.status(200).json({
            message: 'Banners Image Uploaded Successfully',
            success: true,
            banners: {
                image: (await bannersImage).secure_url,
                link: link
            }
        })


    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



export const getHomeBanners = async (req, res) => {
    try {
        const getBanners = await Home.findOne()

        console.log(getBanners)

        if (!getBanners) {
            return res.status(404).json({
                message: 'No Banners Found',
                success: true
            })
        }


        return res.status(200).json({
            message: "Successfully Retrive Banners",
            success: true,
            banners: getBanners.banners
        })
    } catch (error) {
        return res.status(500).json({
            message: 'Internal server error',
            success: false
        })
    }
}
