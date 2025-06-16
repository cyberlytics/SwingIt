import { describe, it, expect, vi } from "vitest";
import { startGameHandler } from "../handler/startGameHandler.js";  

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

describe("startGameHandler", () => {

  it("should return 400 if request has no body", async() => {
    const req = {
        user:{
            id: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await startGameHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the user id is not set", async() => {
    const req = {
        user:{
            id: null
        },
        body:{
            lobbyId: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await startGameHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the lobbyId is not set", async() => {
    const req = {
        user:{
            id: 1
        },
        body:{
            lobbyId: null
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await startGameHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 403 if the user is not part of the lobby", async() => {
    const req = {
        user:{
            id: 1
        },
        body:{
            lobbyId: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count: 0 }]);
    });

    const res = createMockResponse();
    await startGameHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(403);
  });

  it("should return 200 game was started", async() => {
    const req = {
        user:{
            id: 1
        },
        body:{
            lobbyId: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count: 1 }]);
    });

    const res = createMockResponse();
    await startGameHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
