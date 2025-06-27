import { describe, it, expect, vi } from "vitest";
import { setGameOptions, getGameOptions } from "../handler/gameOptionsHandler.js";  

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

describe("setGameOptions", () => {

  it("should return 400 if the request has no body", async() => {
    const req = {
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await setGameOptions(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the userId is not set", async() => {
    const req = {
        user:{
            id: null
        },
        body:{
            lobbyId: 1,
            trackCount: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await setGameOptions(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the lobbyId is not set", async() => {
    const req = {
        user:{
            id: 1
        },
        body:{
            lobbyId: null,
            trackCount: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await setGameOptions(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 400 if the trackCount is not set", async() => {
    const req = {
        user:{
            id: 1
        },
        body:{
            lobbyId: 1,
            trackCount: null
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await setGameOptions(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if the gameOptions can be saved", async() => {
    const req = {
        user:{
            id: 1
        },
        body:{
            lobbyId: 1,
            trackCount: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count: 1 }]);
    });

    const res = createMockResponse();
    await setGameOptions(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });

});

describe("getGameOptions", () => {

  it("should return 400 if the request has no body", async() => {
    const req = {
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    await getGameOptions(req, res);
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
    await getGameOptions(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if the gameOptions can be received", async() => {
    const req = {
        user:{
            id: 1
        },
        body:{
            lobbyId: 1,
            trackCount: 1
        }
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{ count: 1 }]);
    });

    const res = createMockResponse();
    await setGameOptions(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
