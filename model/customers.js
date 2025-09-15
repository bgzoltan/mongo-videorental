import mongoose from "mongoose";

export const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  isGold: { type: Boolean, default: false },
});

export const Customer = mongoose.model("Customer", customerSchema);