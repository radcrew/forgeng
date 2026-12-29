import { render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MeshGradient } from "@components/site/ui";

const engine = vi.hoisted(() => ({
  create: vi.fn(),
}));

vi.mock("@components/site/ui/mesh-gradient-engine", () => ({
  createMeshGradient: engine.create,
}));

class Observer {
  observe() {}
  disconnect() {}
}

describe("MeshGradient", () => {
  beforeEach(() => {
    vi.stubGlobal("ResizeObserver", Observer);
    vi.stubGlobal("IntersectionObserver", Observer);
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    engine.create.mockReset();
  });

  it("draws on a canvas that screen readers skip", () => {
    engine.create.mockImplementation(() => {
      throw new Error("No WebGL");
    });
    const { container } = render(<MeshGradient className="h-40" />);
    const canvas = container.querySelector("canvas");
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas).toHaveClass("h-40");
  });

  it("stays clear without WebGL, so the glow behind it shows", async () => {
    engine.create.mockImplementation(() => {
      throw new Error("No WebGL");
    });
    const { container } = render(<MeshGradient />);
    await waitFor(() => expect(engine.create).toHaveBeenCalled());
    expect(container.querySelector("canvas")).not.toHaveAttribute("data-ready");
  });

  it("frees the graphics memory when it leaves the page", async () => {
    const destroy = vi.fn();
    engine.create.mockReturnValue({ resize: vi.fn(), draw: vi.fn(), settle: vi.fn(), destroy });
    const { unmount } = render(<MeshGradient />);
    await waitFor(() => expect(engine.create).toHaveBeenCalled());
    unmount();
    expect(destroy).toHaveBeenCalled();
  });
});
