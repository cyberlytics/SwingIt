import { describe, it, expect, vi } from "vitest";
import { ballMovedHandler } from "../handler/ballMovedHandler.js";  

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

describe("ballMovedHandler", () => {

  it("should return 400 if the request has no body", async() => {
    const req = {
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await ballMovedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the user has no id", async() => {
    const req = {
      user:{
        id: null
      },
      body:{
        velocityX: 1,
        velocityY: 1,
        trackId: 1,
        strokeCount: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await ballMovedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the velocity is undefined", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        velocityX: undefined,
        velocityY: undefined,
        trackId: 1,
        strokeCount: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await ballMovedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the trackId is undefined", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        velocityX: 1,
        velocityY: 1,
        trackId: undefined,
        strokeCount: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await ballMovedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the strokeCount is undefined", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        velocityX: 1,
        velocityY: 1,
        trackId: 1,
        strokeCount: undefined
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await ballMovedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if the ball was moved", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        velocityX: 1,
        velocityY: 1,
        trackId: 1,
        strokeCount: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count: 1 }]);
    });

    const res = createMockResponse();
    await ballMovedHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
