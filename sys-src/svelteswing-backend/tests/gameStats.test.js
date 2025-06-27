import { describe, it, expect, vi } from "vitest";
import { gameStatsHandler } from "../handler/gameStatsHandler.js";  

vi.mock("../db/db.js", () => ({
  connection: {
    query: vi.fn(),
  },
}));

const { connection } = await import("../db/db.js");

function createMockResponse() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
}

describe("gameStatsHandler", () => {

  it("should return 400 if the request has no body", async() => {
    const req = {
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await gameStatsHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the user has no id", async() => {
    const req = {
      user:{
        id: null
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await gameStatsHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if the gameStats can be saved", async() => {
    const req = {
      user:{
        id: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count:1 }]);
    });

    const res = createMockResponse();
    await gameStatsHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
