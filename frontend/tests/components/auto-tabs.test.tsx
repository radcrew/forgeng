import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { AutoTabs } from "@components/site/ui";

const TABS = [
  { id: "one", label: "One", content: <p>First panel</p> },
  { id: "two", label: "Two", content: <p>Second panel</p> },
  { id: "three", label: "Three", content: <p>Third panel</p> },
];

const renderTabs = () => render(<AutoTabs label="Roles" tabs={TABS} />);
const panelOf = (name: string) => screen.getByText(name).parentElement as HTMLElement;

describe("AutoTabs", () => {
  it("shows the first tab and keeps the other panels in place but invisible", () => {
    renderTabs();
    expect(screen.getByRole("tab", { name: "One" })).toHaveAttribute("aria-selected", "true");
    expect(panelOf("First panel")).not.toHaveClass("invisible");
    expect(panelOf("Second panel")).toHaveClass("invisible");
  });

  it("moves to the next tab when the progress bar finishes", () => {
    const { container } = renderTabs();
    const bar = container.querySelector(".s-autotab-bar") as Element;
    // jsdom has no CSS animations, so React may listen for the prefixed event name. Fire both.
    fireEvent(bar, new Event("animationend", { bubbles: true }));
    fireEvent(bar, new Event("webkitAnimationEnd", { bubbles: true }));
    expect(screen.getByRole("tab", { name: "Two" })).toHaveAttribute("aria-selected", "true");
  });

  it("stops playing when a tab is chosen", async () => {
    const { container } = renderTabs();
    await userEvent.click(screen.getByRole("tab", { name: "Three" }));
    expect(screen.getByRole("tab", { name: "Three" })).toHaveAttribute("aria-selected", "true");
    expect(container.querySelector(".s-autotab-bar")).toBeNull();
    expect(screen.getByRole("button", { name: "Play roles" })).toBeInTheDocument();
  });

  it("pauses and plays again with the button", async () => {
    const { container } = renderTabs();
    await userEvent.click(screen.getByRole("button", { name: "Pause roles" }));
    expect(container.querySelector(".s-autotab-bar")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Play roles" }));
    expect(container.querySelector(".s-autotab-bar")).not.toBeNull();
  });

  it("moves with the arrow, Home, and End keys", async () => {
    renderTabs();
    screen.getByRole("tab", { name: "One" }).focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Three" })).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "One" })).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Three" })).toHaveAttribute("aria-selected", "true");
  });
});
