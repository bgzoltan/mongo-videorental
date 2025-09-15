import mongoose from "mongoose";
import { genreSchema } from "./genres.js";
import Joi from "joi";

export const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: genreSchema,
  numberInStock: { type: Number, default: 0 },
  dailyRentalRate: { type: Number, default: 0 },
});

const joiMovieSchema = Joi.object({
  title: Joi.string().required(),
  genre: Joi.object({
    name: Joi.string().required(),
    description: Joi.string()
  }).required(),
  numberInStock: Joi.number().min(0).required(),
  dailyRentalRate: Joi.number().min(0).required(),
});

export const validateMovie = (movie) => {
  return joiMovieSchema.validate(movie);
};

export const Movie = mongoose.model("Movie", movieSchema);
