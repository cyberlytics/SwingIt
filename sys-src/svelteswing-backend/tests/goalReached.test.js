import { describe, it, expect, vi } from "vitest";
import { goalReachedHandler } from "../handler/goalReachedHandler.js";  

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

describe("goalReachedHandler", () => {

  it("should return 400 if the request has no body", async() => {
    const req = {
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await goalReachedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the user has no id", async() => {
    const req = {
      user:{
        id: null
      },
      body:{
        trackId: 1,
        strokeCount: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await goalReachedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the trackId is undefined", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        trackId: undefined,
        strokeCount: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await goalReachedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if strokeCount is undefined", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        trackId: 1,
        strokeCount: undefined
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await goalReachedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if the gameStats can be saved", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        trackId: 1,
        strokeCount: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count:1 }]);
    });

    const res = createMockResponse();
    await goalReachedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
