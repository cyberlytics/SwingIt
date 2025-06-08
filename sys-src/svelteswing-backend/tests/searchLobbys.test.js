import { describe, it, expect, vi } from "vitest";
import { searchLobbysHandler } from "../handler/searchLobbysHandler.js";     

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

describe("searchLobbysHandler", () => {

  // TODO mock: user with jwt token part of lobby and not part of lobby (2 tests)

  // it("should return 200 if at least one lobby can be found", () => {
  //   const req = {
  //     body: {},
  //   };

  //   const res = createMockResponse();
  //   searchLobbysHandler(req, res);
  //   expect(res.status).toHaveBeenCalledWith(200);
  // });

  it("should return 400 if the filter is not a string", () => {
    const req = {
      body: {
        filter: 1
      },
    };

    const res = createMockResponse();
    searchLobbysHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if the filter is not set", () => {
    const req = {
      body: {
        filter: ""
      },
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    searchLobbysHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
