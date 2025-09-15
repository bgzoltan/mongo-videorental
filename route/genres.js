import express from "express";
import { Genre } from "../model/genres.js";

export const router = express.Router();

router.post("/genres", async (req, res) => {
  const genre = req.body;
  const newGenre = new Genre(genre);
  try {
    const response = await newGenre.save();
    if (!response) {
      const err = new Error("Error during create genre.");
      err.status = 400;
      throw err;
    } else {
      res.status(201).send(response);
    }
  } catch (err) {
    console.error("Error: ", err);
    res.status(err.status).send(err.message);
  }
});

router.get("/genre", async (req, res) => {
  try {
    const genres = await Genre.find();
    res.status(200).send(genres);
  } catch (err) {
    console.error("Error: ", err);
    res.status(err.status).send(err.message);
  }
});
