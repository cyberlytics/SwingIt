import { render, fireEvent } from "@testing-library/svelte";
import { vi, test, expect, beforeEach, afterEach } from "vitest";
import Course from "../src/lib_svelte/gameplay/Course.svelte";

let gameContextMock;
let showGoalPopupMock;

// Mock svelte setContext
vi.mock("svelte", async (original) => {
  const mod = await original();
  return {
    ...mod,
    getContext: vi.fn((key) => {
      if (key === "gameContext") return gameContextMock;
      if (key === "showGoalPopup") return showGoalPopupMock;
    }),
  };
});

beforeEach(() => {
  gameContextMock = {
    isGameActive: true,
    strokeCount: 0,
  };

  showGoalPopupMock = vi.fn();

  const course = document.createElement("div");
  course.setAttribute("id", "course");
  course.style.position = "relative";
  document.body.appendChild(course);
});

afterEach(() => {
  document.body.innerHTML = "";
  vi.resetAllMocks();
});

test("Course renders correctly with Track 1 at the beginning", () => {
  const { container } = render(Course);

  const goal = container.querySelector("#goal1");
  const ball = container.querySelector(".ball");

  expect(goal).toBeInTheDocument();
  expect(ball).toBeInTheDocument();
});

test("Switching tracks renders correct goals", async () => {
  const { component, container } = render(Course);

  //switch to track 2
  component.setupTrack(2);
  await Promise.resolve();

  expect(container.querySelector("#goal2")).toBeInTheDocument();

  //switch to track 3
  component.setupTrack(3);
  await Promise.resolve();

  expect(container.querySelector("#goal3")).toBeInTheDocument();
});
