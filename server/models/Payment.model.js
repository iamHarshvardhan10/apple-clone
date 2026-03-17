import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
  provider: String,
  paymentId: String,
  amount: Number,
  status: String
}, { timestamps: true });

const Payment = mongoose.model("Payment", paymentSchema)
export default Payment;
