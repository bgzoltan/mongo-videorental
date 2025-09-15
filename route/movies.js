import express from "express";
import { Movie, validateMovie } from "../model/movies.js";
import tryCatchMiddleware from "../middleware/tryCatch.js";
import authenticate from "../middleware/authenticate.js";

export const router = express.Router();

//  * The second parameter is the middleware function to check the token
router.post("/movies", authenticate, async (req, res) => {
  const movie = req.body;

  try {
    const { error } = validateMovie(movie);
    console.log("ERROR ---------------", error);
    if (error) {
      if (error) {
        const err = new Error(error.message);
        err.status = 400;
        throw err;
      }
    }
    const newMovie = new Movie(movie);
    const response = await newMovie.save();
    console.log("MOVIE---------------", response);
    if (!response) {
      const err = new Error("Error during create movie.");
      err.status = 400;
      throw err;
    } else {
      res.status(201).send(response);
    }
  } catch (err) {
    console.log("Error: ", err);
    res.status(err.status ? err.status : 500).send(err.message);
  }
});

router.get(
  "/movies",
  authenticate,
  // tryCatchMiddleware(async (req, res) => {
  //   console.log('GET ROUTER CALLED -----------------')
  //   const movies = await Movie.find();
  //   res.status(200).send(movies);
  // })
  async (req, res) => {
    console.log("GET ROUTER CALLED -----------------");
    try {
      const movies = await Movie.find();
      console.log('MOVIES LIST ---------------',movies)
      res.status(200).send(movies);
    } catch (err) {
      console.log("Error: ", err);
      res.status(err.status).send(err.message);
    }
  }
);

router.delete("/movies/:id", authenticate, async (req, res) => {
  const { id } = req.params;
  try {
    const response = await Movie.findByIdAndDelete(id);
    if (response.deletedCount == 0) {
      const err = new Error("The movie does not exist.");
      err.status = 404;
      throw err;
    }
    res.status(200).send(response);
  } catch (err) {
    console.error("Error: ", err);
    res.status(err.status).send(err.message);
  }
});

router.put("/movies/:id", authenticate, async (req, res) => {
  const { title, genre, numberInStock, dailyRentalrate } = req.body;
  const { id } = req.params;

  try {
    const response = await Movie.updateOne(
      { _id: id },
      {
        $set: {
          title,
          genre,
          numberInStock,
          dailyRentalrate,
        },
      }
    );
    if (response.modifiedCount == 0) {
      const error = new Error("There is no movie with this id.");
      error.status = 400;
      throw error;
    }
    res.status(200).send(response);
  } catch (err) {
    console.error("Error: ", err);
    res
      .status(err.status ? err.status : 400)
      .send(err.message ? err.message : "Uknown error");
  }
});
