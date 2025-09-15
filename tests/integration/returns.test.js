import mongoose from "mongoose";
import { User } from "../../model/users.js";
import { Rentals } from "../../model/rentals.js";
import request from "supertest";
import { app } from "../../index.js";
import { Movie } from "../../model/movies.js";

describe("/api/returns", () => {
  let token;
  let customerId;
  let movieId;
  let requestFn;
  let movieInDbBefore;

  beforeEach(async () => {
    server = app.listen();
    token = new User().generateToken();
    customerId = new mongoose.Types.ObjectId();
    movieId = new mongoose.Types.ObjectId();
    requestFn = () =>
      request(app)
        .post("/api/returns")
        .send({ customerId, movieId })
        .set({ "x-auth-token": token });
  });

  afterEach(async () => {
    // Tell Jest to wait for the server to close.
    // The Promise resolves only when the 'close' event is emitted.
    await Movie.deleteOne({ title: "Ulzana" });
    await new Promise((resolve) => server.close(resolve));
    console.log("Express server closed."); // This log will now be seen by Jest
  });

  it("should return error 401 when token is not included", async () => {
    token = "";
    const response = await requestFn();
    expect(response.status).toBe(401);
  });

  it("should return error 400 when customerId is not included", async () => {
    customerId = "";
    const response = await requestFn();

    expect(response.status).toBe(400);
  });

  it("should return error 400 when movieId is not included", async () => {
    movieId = "";
    const response = await requestFn();
    expect(response.status).toBe(400);
  });

  it("should return error 404 when rental is not found", async () => {
    const response = await requestFn();
    expect(response.status).toBe(404);
  });

  it("should return status 201 on a valid rental", async () => {
    //  Sending a valid rental request
    customerId = "686249519b52513aa64252b9";
    movieId = "68c36efe5bb126742cabf309";
    movieInDbBefore = await Movie.findOne({ _id: movieId });
    const resRentals = await request(app)
      .post("/api/rentals")
      .send({ customerId, movieId })
      .set({ "x-auth-token": token });
    expect(resRentals.status).toBe(201);
  });

  it("should return status 200 on a valid return request", async () => {
    //  Sending a valid rental request
    customerId = "686249519b52513aa64252b9";
    movieId = "68c36efe5bb126742cabf309";

    const response = await requestFn();
    expect(response.status).toBe(200);
  });

  it("should return a valid returns date", async () => {
    //  Sending a valid rental request
    customerId = "686249519b52513aa64252b9";
    movieId = "68c36efe5bb126742cabf309";
    const response = await requestFn();

    const { returns } = response.body;
    const currentDate = new Date();
    expect(
      currentDate.getTime() - new Date(returns.date).getTime()
    ).toBeLessThan(10 * 1000);
  });

  it("should return a valid rental fee", async () => {
    //  Sending a valid rental request
    customerId = "686249519b52513aa64252b9";
    movieId = "68c36efe5bb126742cabf309";
    const response = await requestFn();

    const { returns } = response.body;
    expect(returns.fee).toBe(14);
  });

  it("should return a decreased stock in movie db", async () => {
    //  Sending a valid rental request
    customerId = "686249519b52513aa64252b9";
    movieId = "68c36efe5bb126742cabf309";
    await requestFn();

    const movieInDbAfter = await Movie.findOne({ _id: movieId });
    expect(movieInDbAfter.numberInStock).toBe(
      movieInDbBefore.numberInStock - 1
    );
  });

  it("should return a decreased stock in rentals", async () => {
    //  Sending a valid rental request
    customerId = "686249519b52513aa64252b9";
    movieId = "68c36efe5bb126742cabf309";
    const response = await requestFn();
    const { movie } = response.body;

    await Rentals.deleteMany({});
    expect(movie.numberInStock).toBe(movieInDbBefore.numberInStock - 1);
  });
});
