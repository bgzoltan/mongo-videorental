import mongoose from "mongoose";
import Joi from "joi";
import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";

// * to use .env need to install dotenv package
configDotenv();

const emailRegex = /^\S+@\S+\.\S+$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true, maxlength: 15, minlength: 3 },
  lastName: { type: String, required: true, maxlength: 15, minlength: 3 },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [emailRegex, "Please enter a valid email address"],
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
    maxlength: 80,
  },
});

// * Adding the generateToken function as a method to the User schema
userSchema.methods.generateToken=function () {
   // * Generate the json webtoken
    const secret = process.env.SECRET;
    const token = jwt.sign({ _id: this._id }, secret);
    return token;
}

export const User = mongoose.model("User", userSchema);

const joiUserSchema = Joi.object({
  firstName: Joi.string().min(3).max(15).required(),
  lastName: Joi.string().min(3).max(15).required(),
  email: Joi.string()
    .min(3)
    .max(25)
    .required()
    .lowercase()
    .pattern(emailRegex)
    .messages({ "string.pattern.base": "Invalid email." }),
  password: Joi.string()
    .min(8)
    .max(15)
    .required()
    .pattern(passwordRegex)
    .messages({ "string.pattern.base": "Invalid password." }),
});

export const validateUser=(user)=>{
    return joiUserSchema.validate(user)
}

const joiAuthSchema = Joi.object({
  email: Joi.string()
    .min(3)
    .max(25)
    .required()
    .lowercase()
    .pattern(emailRegex)
    .messages({ "string.pattern.base": "Invalid email." }),
  password: Joi.string()
    .min(8)
    .max(15)
    .required()
    .pattern(passwordRegex)
    .messages({ "string.pattern.base": "Invalid password." }),
});

export const validateAuth=(auth)=>{
    return joiAuthSchema.validate(auth)
}
