import { describe, test, beforeEach } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { Book } from "../src/models/book.model.js";

const firstBook = {
                    "title": "hola",
                    "author": "nadie",
                    "genre": "Fiction",
                    "year": 2000,
                    "isbn": "9999889999",
                    "pages": 20,
                    "available": "true",
                    "rating": 2
                  };

beforeEach(async () => {
  await Book.deleteMany();
});

describe("POST /book", () => {
  test("Should successfully create a new book", async () => {
    await request(app)
      .post("/book")
      .send(firstBook)
      .expect(200);
  });
});

