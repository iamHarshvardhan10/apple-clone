import SubCategory from "../models/SubCategory.model.js";
import Category from "../models/Category.model.js";
import uploadImageCloudinary from "../utils/imageUploader.js";


// CATEGORIES 
export const createCategory = async (req, res) => {
    try {
        const { name, description, order } = req.body;
        let orderNumber = Number(order)
        console.log(name, description, order)
        console.log(orderNumber)
        if (!name | !description | !order) {
            return res.json({
                message: "All Fields are required",
                success: false
            })
        }


        let slugUrl = name.trim().toLowerCase().replace(/\s+/g, "-");

        console.log('slugUrl', slugUrl)


        const bannerImage = req?.files?.bannerImage;
        console.log('Banner Image', bannerImage)

        const icon = req?.files?.icon;
        console.log('Icons Images', icon)

        if (!bannerImage | !icon) {
            return res.status(404).json({
                message: 'Image Are failed to upload',
                success: false
            })
        }

        const bannerImgeUpload = await uploadImageCloudinary(
            bannerImage,
            process.env.FOLDER_NAME,
            1000,
            1000
        )
        const iconUpload = await uploadImageCloudinary(
            icon,
            process.env.FOLDER_NAME,
            1000,
            1000
        )

        const newCategory = await Category.create({
            name: name,
            slug: slugUrl,
            description: description,
            bannerImage: bannerImgeUpload.secure_url,
            icon: iconUpload.secure_url,
            order: orderNumber

        })

        return res.status(200).json({
            message: 'Category Created Successfully',
            success: true,
            Category: newCategory
        })


    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            success: false,
            error: error.message
        })
    }
}

export const getAllCategoryDetails = async (req, res) => {
    try {
        const allCategory = await Category.find();

        if (!allCategory) {
            return res.status(404).json({
                message: 'No Category Found! Please Update Category',
                success: false
            })
        }

        return res.status(200).json({
            message: 'All Category Fetched Successfully',
            success: true,
            Category: allCategory
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            success: false,
            error: error.message
        })
    }
}



export const getAllCategoryByName = async (req, res) => {
    try {
        const categoryByName = await Category.find().select('name')
        if (!categoryByName) {
            return res.status(404).json({
                message: 'Category Not Found',
                success: false
            })
        }
        return res.status(200).json({
            message: 'Category By Name Fetch Successfully',
            success: true,
            categoryByName
        })
    } catch (error) {
        return res.status(500).json({
            message: 'Internal Server Error',
            success: false,
            error: error.message
        })
    }
}


export const getCategoryById = async (req, res) => {
    try {
        const { categoryId } = req.params;

        const getCategoryId = await Category.findById(categoryId)

        if (!getCategoryId) {
            return res.status(404).json({
                message: 'Category ID not Found! Please Check',
                success: false
            })
        }

        return res.status(200).json({
            message: 'Category Details Fetched',
            success: true,
            categoryDetails: getCategoryId
        })

    } catch (error) {
        return res.status(500).json({
            message: 'Internal Server error',
            success: false,
            error: error.message
        })
    }
}


export const updateCategory = async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                message: 'User Not Found',
                success: false
            })
        }

        const { categoryId } = req.params;

        if (!categoryId) {
            return res.status(400).json({
                message: 'Invalid Category ID',
                success: false
            })
        }

        const category = await Category.findById(categoryId)
        if (!category) {
            return res.status(404).json({
                message: 'Category Not Found',
                success: false
            })
        }

        const { name, description, order } = req.body;

        if (name) {
            category.name = name;
            category.slug = name
                .trim()
                .toLowerCase()
                .replace(/\s+/g, "-");
        }

        if (description) {
            category.description = description;
        }

        if (order !== undefined) {
            category.order = order;
        }

        // Handle image updates (optional)
        if (req.files?.bannerImage) {
            const bannerUpload = await uploadImageCloudinary(
                req.files.bannerImage,
                process.env.FOLDER_NAME,
                1000,
                1000
            );
            category.bannerImage = bannerUpload.secure_url;
        }

        if (req.files?.icon) {
            const iconUpload = await uploadImageCloudinary(
                req.files.icon,
                process.env.FOLDER_NAME,
                1000,
                1000
            );
            category.icon = iconUpload.secure_url;
        }

        await category.save();

        return res.status(200).json({
            message: "Category updated successfully",
            success: true,
            updatedCategory: category
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Internal Server Error',
            success: false,
            error: error.message
        })
    }
}


// SUBCATEGORIES

export const createSubCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;

        console.log('Check 1', categoryId)
        const { name, descriptions, order } = req.body;
        console.log('Check 2', name)
        console.log('Check 2', descriptions)
        console.log('Check 2', order)
        if (!name || !descriptions || !order) {
            return res.status(404).json({
                message: 'All Fields Are Required',
                success: false
            })
        }

        let slugUrl = name.trim().toLowerCase().replace(/\s+/g, "-");

        console.log('slugUrl', slugUrl)

        const CategoryPresent = await Category.findById(categoryId)

        if (!CategoryPresent) {
            return res.status(404).json({
                message: 'Category Id is Invalid',
                success: false
            })
        }

        const subCategoryImage = req?.files?.image;

        if (!subCategoryImage || !req.files.image) {
            return res.status(404).json({
                message: 'Image Not Found',
                success: false
            })
        }

        const subCategoryImageUpload = await uploadImageCloudinary(
            subCategoryImage,
            process.env.FOLDER_NAME,
            1000,
            1000
        )

        console.log('SUBCATEGORY IMAGE', subCategoryImageUpload)

        const newSubCategory = await SubCategory.create({
            name: name,
            slug: slugUrl,
            categoryId: CategoryPresent._id,
            descriptions,
            image: subCategoryImageUpload.secure_url,
            order: order ? Number(order) : undefined
        })

        return res.status(200).json({
            message: 'New SubCategory Created Successfully',
            success: true,
            newSubCategory
        })
    } catch (error) {
        return res.status(500).json({
            message: `Internal Server Error :- ${error.message}`,
            success: false,
            error: error.message
        })
    }
}



// GET SUBCATEGORIES WITH CATEGORY ID
export const getCategoryWithSubCategories = async (req, res) => {
    try {
        const { categoryId } = req.params;

        const category = await Category.findById(categoryId)
            .populate("subCategories");

        return res.status(200).json({
            success: true,
            data: category
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



export const getAllCategoriesWithSubcategories = async (req, res) => {
    try {
        const categoriesWithSubCategories = await Category.find().populate('subCategories')

        return res.status(200).json({
            success: true,
            message: 'Categories with SubCategories Retrived Successfully',
            data: categoriesWithSubCategories
        })
    } catch (error) {
        return res.status(500).json({
            message: 'Internal Server Error',
            success: false,
            error: error.message
        })
    }
}