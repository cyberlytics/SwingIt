import { describe, it, expect, vi } from "vitest";
import { registerUserHandler } from "../handler/registerUserHandler.js";  

const mockQuery = vi.fn();

vi.mock("../db/db.js", () => ({
  connection: {
    query: (...args) => mockQuery(...args),
  },
}));

function createMockResponse() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
}

describe("registerUserHandler", () => {

  it("should return 400 if username is a null string", () => {
    const req = {
      body: {
        username: "",
        password: "somepassword",
      },
    };

    const res = createMockResponse();
    registerUserHandler(req, res);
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
    registerUserHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if a user can be registered", () => {
    const req = {
      body: {
        username: "test",
        password: "test",
      },
    };

    //TODO: soll mit der gemockten DB interagieren können

    const res = createMockResponse();
    registerUserHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
