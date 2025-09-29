import { renderHook, act } from "@testing-library/react";
import { useCounter } from "@/hooks/useCounter";

describe("useCounter", () => {
  it("increments, decrements, and resets", () => {
    const { result } = renderHook(() => useCounter(5));

    act(() => result.current.inc());
    expect(result.current.count).toBe(6);

    act(() => result.current.dec());
    expect(result.current.count).toBe(5);

    act(() => result.current.reset());
    expect(result.current.count).toBe(5);
  });
});
