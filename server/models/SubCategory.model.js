import mongoose from 'mongoose'


const subCategorySchema = new mongoose.Schema({
    name: {
        type: String,
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    },
    descriptions: {
        type: String
    },
    image: {
        type: String
    },
    order: {
        type: Number,
        unique:true
    }
}, { timestamps: true })

const SubCategory = mongoose.model('SubCategory', subCategorySchema)


export default SubCategory;