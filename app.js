import express from "express";
import { router as customersRouter } from "./route/customers.js";
import { router as ordersRouter } from "./route/orders.js";
import { router as moviesRouter } from "./route/movies.js";
import { router as genresRouter } from "./route/genres.js";
import { router as rentalRouter } from "./route/rentals.js";
import { router as usersRouter } from "./route/users.js";
import { router as authRouter } from "./route/login.js";
import { router as returnsRouter } from "./route/returns.js";

import error from "./middleware/error.js";

const app = express();

app.use(express.json());
app.use("/api", customersRouter); // use the separated router module and extend '/api' route
app.use("/api", ordersRouter);
app.use("/api", moviesRouter);
app.use("/api", genresRouter);
app.use("/api", rentalRouter);
app.use("/api", usersRouter);
app.use("/api", authRouter);
app.use("/api", returnsRouter);

// Root route
app.get("/", (req, res) => {
  res.status(200).send("Hello Test API.");
});

// Error middleware last
app.use(error);

export default app;