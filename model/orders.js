import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  productList: [
    {
      name: { type: String, required: true },
      qty: { type: Number, required: true },
    },
  ],
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
});

export const Order = mongoose.model("Order", orderSchema);
