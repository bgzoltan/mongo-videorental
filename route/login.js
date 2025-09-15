import express from "express";
import _ from "lodash";
import bcrypt from "bcrypt";
import { User, validateAuth } from "../model/users.js";

export const router = express.Router();

router.post("/login", async (req, res) => {
  const credentials = req.body;

  try {
    const { error } = validateAuth(credentials);
    const {email, psw}=credentials

    if (error) {
      const err = new Error(error.message);
      err.status = 400;
      throw err;
    }

    const user = await User.findOne({ email: email });
    if (!user) {
      const err = new Error("Invalid email or password.");
      err.status = 400;
      throw err;
    }
    const isValidPassword = await bcrypt.compare(psw, user.password);
    if (!isValidPassword) {
      const err = new Error("Invalid email or password.");
      err.status = 400;
      throw err;
    }

    // * Generate the json webtoken
    const token=user.generateToken();

    return res.header('x-auth-token',token).status(200).send('Token');
  } catch (err) {
    console.error(err);
    return res
      .status(err.status ? err.status : 500)
      .send(err.message ? err.message : "Error during create new user.");
  }
});
