import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import useLocalToday from "./useLocalToday";

afterEach(() => vi.useRealTimers());

it("updates labels at local midnight and clears its timer on unmount", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 10, 29, 23, 59, 59));
  const view = renderHook(useLocalToday);
  expect(view.result.current).toBe("2026-11-29");
  act(() => vi.advanceTimersByTime(1200));
  expect(view.result.current).toBe("2026-11-30");
  view.unmount();
  expect(vi.getTimerCount()).toBe(0);
});

it("refreshes the local date when returning to the browser tab", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 10, 29, 12));
  const view = renderHook(useLocalToday);
  vi.setSystemTime(new Date(2026, 10, 30, 12));
  act(() => document.dispatchEvent(new Event("visibilitychange")));
  expect(view.result.current).toBe("2026-11-30");
  view.unmount();
});
