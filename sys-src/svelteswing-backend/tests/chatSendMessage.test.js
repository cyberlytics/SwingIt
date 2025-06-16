import { describe, it, expect, vi } from "vitest";
import { chatSendMessageHandler } from "../handler/chatSendMessageHandler.js";  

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

describe("chatSendMessageHandler", () => {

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
    await chatSendMessageHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the user has no id", async() => {
    const req = {
      user:{
        id: null
      },
      body:{
        lobbyId: 1,
        message: "Hello World"
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await chatSendMessageHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if lobbyId is not set", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        lobbyId: null,
        message: "Hello World"
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await chatSendMessageHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if message is not set", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        lobbyId: 1,
        message: null
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await chatSendMessageHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 403 if user is not part of the lobby", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        lobbyId: 1,
        message: "Hello World"
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count: 0 }]);
    });

    const res = createMockResponse();
    await chatSendMessageHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(403);
  });

  it("should return 200 if user can send a message", async() => {
    const req = {
      user:{
        id: 1
      },
      body:{
        lobbyId: 1,
        message: "Hello World"
      }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count: 1 }]);
    });

    const res = createMockResponse();
    await chatSendMessageHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
