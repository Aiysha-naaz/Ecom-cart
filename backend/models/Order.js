import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      qty: { type: Number, default: 1 }
    }
  ],
  total: { type: Number, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true }
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;
