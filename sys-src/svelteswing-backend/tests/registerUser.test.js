import { describe, it, expect, vi } from "vitest";
import { registerUserHandler } from "../handler/registerUserHandler.js";  

import { connection } from "../db/db.js";      

vi.mock("../db/db.js", () => ({
  connection: {
    query: vi.fn(),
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

  it("should return 400 if req has no body", () => {
    const req = {

    };

    const res = createMockResponse();
    registerUserHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });
});
