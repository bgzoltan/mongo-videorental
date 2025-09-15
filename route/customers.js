import express from "express";
import { Customer } from "../model/customers.js";
export const router = express.Router(); // * To separate the routes from the main module

router.post("/customers", async (req, res) => {
  const { name, phone, isGold } = req.body;

  const customer = {
    name,
    phone,
    isGold,
  };

  try {
    let newCustomer = new Customer(customer);
    const response = await newCustomer.save();

    if (!response) {
      const err = new Error("Error during create customer.");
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

router.get("/customers", async (req, res) => {
  try {
    const response = await Customer.find();
    if (response.lenght == 0) {
      const err = new Error("The database is empty.");
      err.status = 400;
      throw err;
    } else {
      res.status(200).send(response);
    }
  } catch (err) {
    console.error("Error :", err);
    res.status(err.status).send(err.message);
  }
});

router.delete("/customers/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const response = await Customer.deleteOne({ _id: id });
    if (response.deletedCount == 0) {
      const err = new Error("The customer does not exist.");
      err.status = 404;
      throw err;
    } else {
      res.status(200).send("Customer deleted.");
    }
  } catch (err) {
    res.status(err.status ? err.status : 500).send(err.message);
    console.error("Error:", err);
  }
});

router.put("/customers/:id", async (req, res) => {
  const id = req.params.id;
  const { name, phone, isGold } = req.body;
  try {
    const customer = await Customer.findById(id);
    if (!customer) {
      const err = new Error("The customer does not exist.");
      err.status = 404;
      throw err;
    } else {
      customer.set({ name, phone, isGold });
      const response = await customer.save();
      if (!response) {
        const err = new Error("Error during customer update.");
        err.status = 500;
        throw err;
      } else {
        res.status(200).send(response);
      }
    }
  } catch (err) {
    res.status(err.status ? err.status : 500).send(err.message);
    console.error("Error:", err);
  }
});
