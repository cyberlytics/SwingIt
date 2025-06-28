import { render } from '@testing-library/svelte';
import { vi, test, expect, beforeEach, afterEach } from 'vitest';
import Ball from '../src/lib_svelte/gameplay/Ball.svelte';

// Global mocks
let gameContextMock;
let showGoalPopupMock;
let userDataMock;

// Mock svelte getContext
vi.mock('svelte', async (original) => {
  const mod = await original();
  return {
    ...mod,
    getContext: vi.fn((key) => {
      if (key === 'gameContext') return gameContextMock;
      if (key === 'showGoalPopup') return showGoalPopupMock;
      if (key === 'USER_DATA') return userDataMock;
      if (key === 'BACKEND_DATA') return {
        host: 'http://localhost',
        endpoints: { ballMoved: '/api/ballMoved' }
      }; 
    }),
  };
});

const mockFetch = vi.fn(() =>
  Promise.resolve({
    status: 200,
    ok: true,
    json: () => Promise.resolve({ message: 'ok'}),
  })
);
global.fetch = mockFetch;

beforeEach(() => {
  // Setup mocked context
  gameContextMock = {
    isGameActive: true,
    strokeCount: 0,
  };

  userDataMock = { id: 'test-user', token: 'dummy' };

  showGoalPopupMock = vi.fn();

  // Add a mock goal element to the DOM
  const course = document.createElement('div');
  course.setAttribute('id', 'course');
  course.style.position = 'relative';
  document.body.appendChild(course);

  const goal = document.createElement('div');
  goal.classList.add('goal');
  goal.style.position = 'absolute';
  goal.style.left = '100px';
  goal.style.top = '100px';
  goal.style.width = '20px';
  goal.style.height = '20px';
  course.appendChild(goal);

  mockFetch.mockClear();
});

afterEach(() => {
  document.body.innerHTML = '';
  vi.resetAllMocks();
});

test("A golfball is rendered correctly", () => {
  const { container } = render(Ball, {
    props: { startX: 0, startY: 0 },
  });

  const ballEl = container.querySelector('.ball');
  expect(ballEl).toBeInTheDocument();
});

test("A golfball can be shot, which increases the stroke count", async () => {
  const { container } = render(Ball, {
    props: { startX: 0, startY: 0, playable: true },
  });

  const ball = container.querySelector('.ball');

  // Fake bounding box of the ball
  ball.getBoundingClientRect = vi.fn(() => ({
    left: 0,
    right: 20,
    top: 0,
    bottom: 20,
  }));

  // Simulate clicking on the ball
  document.dispatchEvent(new MouseEvent('mousedown', {
    clientX: 10,
    clientY: 10,
    bubbles: true,
  }));

  document.dispatchEvent(new MouseEvent('mouseup', {
    clientX: 30,
    clientY: 30,
    bubbles: true,
  }));

  // Expect stroke count to increase
  expect(gameContextMock.strokeCount).toBe(1);
});

test("Does not increment stroke count if game is inactive", async () => {
  gameContextMock.isGameActive = false;

  const { container } = render(Ball, {
    props: { startX: 0, startY: 0 },
  });

  const ball = container.querySelector('.ball');
  ball.getBoundingClientRect = vi.fn(() => ({
    left: 0,
    right: 20,
    top: 0,
    bottom: 20,
  }));

  document.dispatchEvent(new MouseEvent('mousedown', {
    clientX: 10,
    clientY: 10,
    bubbles: true,
  }));

  document.dispatchEvent(new MouseEvent('mouseup', {
    clientX: 30,
    clientY: 30,
    bubbles: true,
  }));

  expect(gameContextMock.strokeCount).toBe(0);
});

test("Ball reaching goal triggers showGoalPopup", async () => {
  const { container } = render(Ball, {
    props: { startX: 100, startY: 100, playable: true },
  });

  const ball = container.querySelector('.ball');

  ball.getBoundingClientRect = vi.fn(() => ({
    left: 100,
    right: 120,
    top: 100,
    bottom: 120,
  }));

  const goal = document.querySelector('.goal');
  goal.getBoundingClientRect = () => ({
    left: 100,
    right: 120,
    top: 100,
    bottom: 120,
  });

  document.dispatchEvent(new MouseEvent('mousedown', {
    clientX: 105,
    clientY: 105,
    bubbles: true,
  }));

  document.dispatchEvent(new MouseEvent('mouseup', {
    clientX: 105,
    clientY: 105,
    bubbles: true,
  }));

  // Wait for the animation to potentially call the goal popup
  await new Promise((resolve) => setTimeout(resolve, 300));

  expect(showGoalPopupMock).toHaveBeenCalledWith(1);
});
