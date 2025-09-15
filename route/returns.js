import express from "express";
import { Rentals } from "../model/rentals.js";
import auth from "../middleware/authenticate.js";
import moment from "moment";
export const router = express.Router();

// User brings the movie back
router.post("/returns", auth, async (req, res) => {

  const { customerId, movieId } = req.body;
  try {
    if (!customerId) {
      const err = new Error("Customer ID is not provided.");
      err.status = 400;
      throw err;
    }

    if (!movieId) {
      const err = new Error("Movie ID is not provided.");
      err.status = 400;
      throw err;
    }

    const rental = await Rentals.findOne({
      "customer._id": customerId,
      "movie._id": movieId,
    });

    if (!rental) {
      const err = new Error("Rental does not exist.");
      err.status = 404;
      throw err;
    }

    // Modify returns values
    rental.returns.returned = true;
    rental.returns.date = new Date();
    rental.returns.fee =
      moment().diff(rental.date, "days") * rental.movie.dailyRentalRate;
    await rental.save();

    return res.status(200).send(rental);
  } catch (err) {
    console.log(
      err.message ? err.message : "Error occured during returns post"
    );
    res
      .status(err.status ? err.status : 500)
      .send(err.message ? err.message : "Error occured during returns post");
  }
});
