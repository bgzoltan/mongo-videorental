import { Order } from "../model/orders.js";
import express from "express";
export const router = express.Router();

router.post("/orders", async (req, res) => {
  const { productList, customer } = req.body;
  const order = {
    productList,
    customer,
  };

  const newOrder = new Order(order);
  try {
    const response = await newOrder.save();
    if (!response) {
      const err = new Error("Error creating new order.");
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

router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().populate("customer", "name -_id");
    res.status(200).send(orders);
  } catch (err) {
    console.error("Error: ", err);
    res.status(err.status).send(err.message);
  }
});
