import { describe, it, expect, vi } from "vitest";
import { checkOwnership } from "../handler/checkOwnershipHandler.js";  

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

describe("checkOwnership", () => {

  it("should return 400 if request has no body", () => {
    const req = {};

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    checkOwnership(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if user has no id", () => {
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
    checkOwnership(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 401 if the user is not the owner", () => {
    const req = {
        user:{
            id: 1
        },
        body:{
            lobbyId: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ owner: 0 }]);
    });

    const res = createMockResponse();
    checkOwnership(req, res);
    expect(res.status).toHaveBeenCalledWith(401);
  });
});
