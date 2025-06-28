import { describe, it, expect, vi } from "vitest";
import { loginUserHandler } from "../handler/loginUserHandler.js";     
import crypto from "crypto";
import { error } from "console";

vi.mock("../db/db.js", () => ({
  connection: {
    query: vi.fn(),
  },
}));

vi.mock("jsonwebtoken", () => {
  return {
    __esModule: true, // This line indicates that the module uses ES module syntax
    default: {
      sign: vi.fn(() => "mocked.jwt.token"),
    },
  };
});

const { connection } = await import("../db/db.js");

function createMockResponse() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
}

describe("loginUserHandler", () => {

  it("should return 400 if username is a null string", () => {
    const req = {
      body: {
        username: "",
        password: "somepassword",
      },
    };

    const res = createMockResponse();
    loginUserHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if password is a null string", () => {
    const req = {
      body: {
        username: "test",
        password: "",
      },
    };

    const res = createMockResponse();
    loginUserHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if req has no body", () => {
    const req = {

    };

    const res = createMockResponse();
    loginUserHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 500 if db query errors", () => {
    const req = {
      body: {
        username: "user",
        password: "pw"
      }
    };
    const res = createMockResponse();
    connection.query.mockImplementation((q, p, cb) => cb(new Error("db error")));
    loginUserHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: expect.stringContaining("Cannot find password of user") }));
  });

  it("should return 401 if a user tries wrong password", () => {
    const req = {
      body: {
        username: "test",
        password: "wrongpassword",
      },
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{
        username: "test",
        password: crypto.createHash("sha256").update("test").digest("base64"),
      }]);
    });

    const res = createMockResponse();
    loginUserHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: "Invalid username or password." }));
  });

  it("should return 200 if a user can be logged in", () => {
    const req = {
      body: {
        username: "test",
        password: "test",
      },
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{
        username: "test",
        password: crypto.createHash("sha256").update("test").digest("base64"),
      }]);
    });

    const res = createMockResponse();
    loginUserHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      token: expect.any(String),
    }));
  });
});
