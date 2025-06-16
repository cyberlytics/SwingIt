import { describe, it, expect, vi } from "vitest";
import { authHandler } from "../handler/authHandler.js";  

vi.mock("../db/db.js", () => ({
  connection: {
    query: vi.fn(),
  },
}));

const { connection } = await import("../db/db.js");

function createMockResponse() {
  return {
    send: vi.fn().mockReturnThis(),
    sendStatus: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
}

describe("authHandler", () => {

  it("should return 401 if header is not present", () => {
    const req = {
        get: vi.fn().mockReturnValue(undefined)
    };

    const res = createMockResponse();
    authHandler(req, res);

    expect(res.sendStatus).toHaveBeenCalledWith(401);
  });

  it("returns 401 if the token is missing after 'Bearer '", () => {
    const req = {
        get: vi.fn().mockReturnValue("Bearer "), // token is empty string
    };
    const res = createMockResponse();

    authHandler(req, res);

    expect(res.send).toHaveBeenCalledWith(401);
  });
});
