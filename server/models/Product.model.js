import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    slug: {
        type: String
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    },
    subCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SubCategory'
    },
    description: {
        type: String
    },
    basePrice: {
        type: Number
    },
    variants: [{
        color: String,
        storage: String,
        price: Number,
        stock: Number
    }],
    specs: {
        type: Object
    },
    images: [{ url: String, isPrimary: Boolean }],
    isFeatured: {
        type: Boolean
    }
}, { timestamps: true })

const Product = mongoose.model('Product', productSchema)
export default Product;