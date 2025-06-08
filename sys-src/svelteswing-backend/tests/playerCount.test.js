import { describe, it, expect, vi } from "vitest";
import { playerCountHandler } from "../handler/playerCountHandler.js";  

const mockQuery = vi.fn();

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

describe("playerCountHandler", () => {

  it("should return 200 if there exists lobbys with a player count", () => {
    const req = {
      body: {},
    };

    connection.query.mockImplementation((q, p, cb) => {
      cb(null, [{}]);
    });

    const res = createMockResponse();
    playerCountHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
