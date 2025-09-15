import express from "express";
import _ from "lodash";
import bcrypt from "bcrypt";
import { validateUser } from "../model/users.js";
import { User } from "../model/users.js";


export const router = express.Router();

router.post("/users", async (req, res) => {
  const user = req.body;

  try {
    const { error } = validateUser(user);

    if (error) {
      const err = new Error(error.message);
      err.status = 400;
      throw err;
    }

    user.password = await bcrypt.hash(user.password, 10);
    const newUser = await User.create(user);
    const token = user.generateToken();
    return res
      .header("x-auth-token", token)
      .status(201)
      .send(_.pick(newUser, ["firstName", "lastName", "email"]));
  } catch (err) {
    console.erroror(err);
    return res

      .status(err.status ? err.status : 500)
      .send(err.message ? err.message : "Error during create new user.");
  }
});

router.get("/users", async (req, res) => {
  try {
    const users = await User.find().sort("firstName");
    return res.status(200).send(users);
  } catch (err) {
    console.error(err);
    return res
      .status(err.status ? err.status : 500)
      .send(err.message ? err.message : "Error during list users.");
  }
});
