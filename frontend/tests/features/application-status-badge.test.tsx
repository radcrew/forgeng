import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ApplicationStatusBadge as StatusBadge } from "@features/applications/components/status-badge";

describe("application StatusBadge", () => {
  it("renders the humanized status label", () => {
    render(<StatusBadge status="pending" />);
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("renders each application status", () => {
    const { rerender } = render(<StatusBadge status="accepted" />);
    expect(screen.getByText("Accepted")).toBeInTheDocument();

    rerender(<StatusBadge status="rejected" />);
    expect(screen.getByText("Rejected")).toBeInTheDocument();
  });
});
