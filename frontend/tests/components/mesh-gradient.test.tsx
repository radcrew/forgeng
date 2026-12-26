import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MeshGradient } from "@components/site/ui";

describe("MeshGradient", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("draws on a canvas that screen readers skip", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const { container } = render(<MeshGradient className="h-40" />);
    const canvas = container.querySelector("canvas");
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas).toHaveClass("h-40");
  });

  it("stays clear and does not start without WebGL, so the glow behind it shows", () => {
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const frame = vi.spyOn(window, "requestAnimationFrame");
    const { container } = render(<MeshGradient />);
    expect(getContext).toHaveBeenCalledWith("webgl", expect.any(Object));
    expect(container.querySelector("canvas")).not.toHaveAttribute("data-ready");
    expect(frame).not.toHaveBeenCalled();
  });
});
