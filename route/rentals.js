import express from "express";
import { Movie} from "../model/movies.js";
import { Rentals, validateId } from "../model/rentals.js";
import { Customer } from "../model/customers.js";
import moment from "moment";

export const router = express.Router();

// * Rent a movie using the movie id
router.post("/rentals", async (req, res) => {
  const { customerId, movieId } = req.body;

  try {
    const { error } = validateId(movieId);

    if (error) {
      const err = new Error(
        error.message ? error.message : "Validation error."
      );
      err.status = 400;
      throw err;
    }

    const movie = await Movie.findById(movieId);
    if (!movie) {
      const error = new Error("Movie does not exist.");
      error.status = 404;
      throw error;
    }

    const customer = await Customer.findById(customerId);
    if (!customer) {
      const error = new Error("Customer does not exist.");
      error.status = 404;
      throw error;
    }

    if (movie.numberInStock <= 0) {
      const error = new Error("Movie is not in stock.");
      error.status = 400;
      throw error;
    }

    //  Decrease the stock when the user rents
    movie.numberInStock -= 1;
    await movie.save();

    // Adding a new rental
    const newRental = new Rentals({
      customer: customer,
      movie: movie,
      date:  moment().add(-7,'days'),  // * Just for testing purpose
      returns: { returned: false, date: new Date(), fee: 0 }, // Default values
    });
    await newRental.save();

    return res.status(201).send(newRental);

  } catch (err) {
    console.error("Error :", err);
    return res
      .status(err.status ? err.status : 500)
      .send(
        err.message
          ? err.message
          : "Something went wrong during create new rental."
      );
  }
});

// * List of rented movies
router.get("/rentals", async (req, res) => {
  try {
    const rentals = await Rentals.find();
    res.status(200).send(rentals);
  } catch (err) {
    console.error("Error: ", err);
    res.status(400).send("Error during list rentals.");
  }
});

// * Give back the rented movie
router.put("/rentals", async (req, res) => {
  const { rentalId } = req.body;
  try {
    const { error } = validateId(rentalId);
    if (error) {
      const err = new Error(error.message);
      err.status = 400;
      throw err;
    }

    const rental = await Rentals.findById(rentalId);
    if (!rental) {
      const error = new Error("Rental does not exist.");
      error.status = 404;
      throw error;
    }
    const movieId = rental.movie["_id"];
    await Rentals.findByIdAndRemove(rentalId);
    const movie = await Movie.findById(movieId);
    if (!movie) {
      const error = new Error("Movie does not exist.");
      error.status = 404;
      throw error;
    }
    movie.numberInStock += 1;
    movie.save();
    return res.status(200).send(movie);
  } catch (err) {
    console.erroror("Error :", err);
    return res
      .status(err.status ? err.status : 500)
      .send(
        err.message
          ? err.message
          : "Something went wrong during create new rental."
      );
  }
});
