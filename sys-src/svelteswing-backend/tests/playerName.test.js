import { describe, it, expect, vi } from "vitest";
import { playerNameHandler } from "../handler/playerNameHandler.js";  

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

describe("playerNameHandler", () => {

  it("should return 400 if request has no body", () => {
    const req = {};

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    playerNameHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if lobbyId is not set", () => {
    const req = {
        body:{
            lobby_id: null
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    playerNameHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if the player names of the lobbys can be retrieved", () => {
    const req = {
        body:{
            lobby_id: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    playerNameHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
