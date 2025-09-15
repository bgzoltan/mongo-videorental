import mongoose from "mongoose";
import { movieSchema } from "./movies.js";
import Joi from 'joi';
import joiObjectId from 'joi-objectid';
import { customerSchema } from "./customers.js";
import { returnSchema } from "./return.js";

const objectId = joiObjectId(Joi); // Validate object id

const rentalsSchema = new mongoose.Schema({
  customer:{type: customerSchema},
  movie: { type: movieSchema, required: true },
  date: { type: Date, default: new Date(), required: true },
  returns:{type: returnSchema}
});

export const Rentals = mongoose.model("Rentals", rentalsSchema);

const joiIdSchema = objectId().required();

export const validateId = (rentalId) => {
  return joiIdSchema.validate(rentalId);
};
