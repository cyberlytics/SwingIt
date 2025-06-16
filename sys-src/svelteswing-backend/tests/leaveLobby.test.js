import { describe, it, expect, vi } from "vitest";
import { leaveLobbyHandler } from "../handler/leaveLobbyHandler.js";  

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

describe("leaveLobbyHandler", () => {

  it("should return 400 if request has no body", async() => {
    const req = {
        user:{
            id: 1
        },
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await leaveLobbyHandler(req, res);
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
    await leaveLobbyHandler(req, res);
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
    await leaveLobbyHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if the user can leave the lobby", async() => {
    const req = {
        user:{
            id: 1
        },
        body:{
            lobbyId: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await leaveLobbyHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
