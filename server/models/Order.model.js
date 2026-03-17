import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    items: Array,
    shippingAddress: Object,
    paymentMethod: String,
    paymentStatus: String,
    orderStatus: { type: String, default: "Processing" },
    totalAmount: Number
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema)
export default Order;
