import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/program" }));

import { NavMenu } from "@components/site/layout/nav-menu";
import { MAIN_NAV } from "@constants/site";

const LEARN = MAIN_NAV.find((item) => item.menu);

const renderMenu = () => {
  if (!LEARN) throw new Error("The Learn tab needs a menu");
  render(
    <ul>
      <NavMenu item={LEARN} active={false} />
    </ul>,
  );
  const button = screen.getByRole("button", { name: /learn/i });
  return { button, item: button.closest("li") as HTMLElement };
};

const isOpen = (button: HTMLElement) => button.getAttribute("aria-expanded") === "true";

describe("NavMenu", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("stays open when the pointer leaves for a moment on its way to the panel", () => {
    const { button, item } = renderMenu();
    fireEvent.mouseEnter(item);
    fireEvent.mouseLeave(item);
    act(() => vi.advanceTimersByTime(200));
    fireEvent.mouseEnter(item);
    act(() => vi.advanceTimersByTime(1000));
    expect(isOpen(button)).toBe(true);
  });

  it("closes a moment after the pointer leaves for good", () => {
    const { button, item } = renderMenu();
    fireEvent.mouseEnter(item);
    fireEvent.mouseLeave(item);
    expect(isOpen(button)).toBe(true);
    act(() => vi.advanceTimersByTime(300));
    expect(isOpen(button)).toBe(false);
  });

  it("stays open when focus goes nowhere, as when Safari presses a link", () => {
    const { button } = renderMenu();
    fireEvent.click(button);
    fireEvent.blur(button, { relatedTarget: null });
    expect(isOpen(button)).toBe(true);
  });

  it("closes when the keyboard moves focus outside", () => {
    const { button } = renderMenu();
    const outside = document.createElement("button");
    document.body.append(outside);
    fireEvent.click(button);
    fireEvent.blur(button, { relatedTarget: outside });
    expect(isOpen(button)).toBe(false);
    outside.remove();
  });

  it("closes on a press outside, and not on a press inside the panel", () => {
    const { button } = renderMenu();
    fireEvent.click(button);
    fireEvent.pointerDown(screen.getByText("Pick the job you want"));
    expect(isOpen(button)).toBe(true);
    fireEvent.pointerDown(document.body);
    expect(isOpen(button)).toBe(false);
  });
});
