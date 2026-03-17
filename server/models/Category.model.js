import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    slug: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    bannerImage: {
        type: String,
        required: true
    },
    icon: {
        type: String,
        required: true
    },
    order: {
        type: Number,
        unique:true
    }
}, { timestamps: true })


categorySchema.virtual("subCategories", {
  ref: "SubCategory",
  localField: "_id",
  foreignField: "categoryId"
});

categorySchema.set("toObject", { virtuals: true });
categorySchema.set("toJSON", { virtuals: true });

const Category = mongoose.model('Category', categorySchema)

export default Category;