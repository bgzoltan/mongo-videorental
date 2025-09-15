import request from "supertest";
import { app} from "../../index.js";
import { User } from "../../model/users.js";
import { Movie } from "../../model/movies.js";

// import { createRequire } from "module";
// const require = createRequire(import.meta.url);

describe("authorization middleware", () => {
  let server;

  beforeAll(async () => {
    // Start the server for testing
    server = app.listen();
  });

  afterAll(async () => {
    // Tell Jest to wait for the server to close.
    // The Promise resolves only when the 'close' event is emitted.
    await new Promise(resolve => server.close(resolve));
    console.log('Express server closed.'); // This log will now be seen by Jest
  });

  const payload = {
    title: "Ulzana",
    genre: {
      name: "Western",
      description: "The film by Gojko Mitic.",
    },
    numberInStock: 1,
    dailyRentalRate: 0,
  };

  let token;

  it("should return 401 if token is not provided", async () => {
    token = "";
    const res = await request(app)
      .post("/api/movies")
      .send(payload)
      .set("x-auth-token", token);
    expect(res.status).toBe(401);
  });

  it("should return 403 if token is not valid", async () => {
    token = "a";
    const res = await request(app)
      .post("/api/movies")
      .send(payload)
      .set("x-auth-token", token);
    expect(res.status).toBe(403);
  });

  it("should return 201 if token is valid", async () => {
    token = new User().generateToken();
    const res = await request(app)
      .post("/api/movies")
      .send(payload)
      .set("x-auth-token", token);

    const response = await Movie.deleteMany({ title: "Ulzana" });
    expect(res.status).toBe(201);
  });
});
