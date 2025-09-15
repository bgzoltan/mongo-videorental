// Supertets is used to test API-s by sending a request to the endpoint similarly to Postman
import request from "supertest";
import { User } from "../../model/users.js";
import { app } from "../../index.js";
import { Movie } from "../../model/movies.js";

let token;

const payload = {
  title: "Ulzana",
  genre: {
    name: "Western",
    description: "The film by Gojko Mitic.",
  },
  numberInStock: 1,
  dailyRentalRate: 0,
};

describe("/api/movies", () => {
  beforeAll(async () => {
    // Start the server for testing
    server = app.listen();
  });

  afterAll(async () => {
    // Tell Jest to wait for the server to close.
    // The Promise resolves only when the 'close' event is emitted.
    await Movie.deleteOne({ title: "Ulzana" });
    await new Promise((resolve) => server.close(resolve));
    console.log("Express server closed."); // This log will now be seen by Jest
  });

  describe("GET", () => {
    it("should return error 401 if no token is provided", async () => {
      token = "";
      const res = await request(app)
        .get("/api/movies")
        .set("x-auth-token", token);

      expect(res.status).toBe(401);
    });

    it("should return status 200 if valid token is provided", async () => {
      token = new User().generateToken();
      const res = await request(app)
        .get("/api/movies")
        .set("x-auth-token", token);
      expect(res.status).toBe(200);
    });
  });

  describe("POST / (protected)", () => {
    it("should return 403 if not valid token", async () => {
      token = "a";

      const res = await request(app)
        .post("/api/movies")
        .send(payload)
        .set("x-auth-token", token);
      expect(res.status).toBe(403);
    });

    it("should return 400 if not valid payload", async () => {
      token = new User().generateToken();
      const res = await request(app)
        .post("/api/movies")
        .set("x-auth-token", token)
        .send({});
      expect(res.status).toBe(400);
    });

    it("should return 201", async () => {
      token = new User().generateToken();
      const res = await request(app)
        .post("/api/movies")
        .send(payload)
        .set("x-auth-token", token);
      expect(res.status).toBe(201);
    });

    it("should save the valid movie", async () => {
      token = new User().generateToken();
      await request(app)
        .post("/api/movies")
        .send(payload)
        .set("x-auth-token", token);
      const resTitle = await Movie.find({ title: payload.title });
      expect(resTitle).not.toBeNull();
    });

    it("the body should contain the movie", async () => {
      token = new User().generateToken();
      const res = await request(app)
        .post("/api/movies")
        .send(payload)
        .set("x-auth-token", token);
      expect(res.body).toHaveProperty("title");
    });
  });
});
