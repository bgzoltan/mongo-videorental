import mongoose from "mongoose";

export const returnSchema = new mongoose.Schema({
  returned: { type: Boolean, default: false, required: true },
  date: { type: Date, default: new Date(), required: true },
  fee: { type: Number, default: 0 },
});
