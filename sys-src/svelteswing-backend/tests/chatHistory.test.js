import { describe, it, expect, vi } from "vitest";
import { chatHistoryHandler } from "../handler/chatHistoryHandler.js";  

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

describe("chatHistoryHandler", () => {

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
    await chatHistoryHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if lobbyId is not set", async() => {
    const req = {
      user:{
        id: 1
      },
      query:{
        lobbyId: null
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await chatHistoryHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 403 if user is not part of the lobby", async() => {
    const req = {
      user:{
        id: 1
      },
      query:{
        lobbyId: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count: 0 }]);
    });

    const res = createMockResponse();
    await chatHistoryHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(403);
  });

  it("should return 200 if user can get a chat history", async() => {
    const req = {
      user:{
        id: 1
      },
      query:{
        lobbyId: 1
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count: 1 }]);
    });

    const res = createMockResponse();
    await chatHistoryHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
