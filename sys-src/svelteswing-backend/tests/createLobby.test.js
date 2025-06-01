import { describe, it, expect, vi } from "vitest";
import { createLobbyHandler } from "../handler/createLobbyHandler.js";     

vi.mock("../db/db.js", () => ({
  connection: {
    query: vi.fn(),
  },
}));

function createMockResponse() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
}

describe("createLobbyHandler", () => {

  it("should return 400 if the request has no body", () => {
    const req = {
    };

    const res = createMockResponse();
    createLobbyHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("should return 200 if the lobby has been created", () => {
    const req = {
        name: "test"
    };

    const res = createMockResponse();
    createLobbyHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });
});
