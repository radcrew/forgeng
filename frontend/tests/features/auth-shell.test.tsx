import { render, screen } from "@testing-library/react";
import { Mail, XCircle } from "lucide-react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthCard, AuthShell } from "@features/auth";

// Next.js fonts only load inside a Next.js build.
vi.mock("@components/site/fonts", () => ({ siteFontClass: "" }));

// The silk background needs WebGL, which jsdom does not have.
vi.mock("@components/site/ui/mesh-gradient-engine", () => ({
  createMeshGradient: () => {
    throw new Error("No WebGL");
  },
}));

class Observer {
  observe() {}
  disconnect() {}
}

describe("AuthShell", () => {
  beforeEach(() => {
    vi.stubGlobal("ResizeObserver", Observer);
    vi.stubGlobal("IntersectionObserver", Observer);
  });

  it("gives the screen a main landmark and a way back to the site", () => {
    render(
      <AuthShell>
        <p>Form</p>
      </AuthShell>,
    );
    expect(screen.getByRole("main")).toHaveTextContent("Form");
    expect(screen.getByRole("link", { name: /forgeng/i })).toHaveAttribute("href", "/");
  });
});

describe("AuthCard.Header", () => {
  it("makes the title the page heading", () => {
    render(
      <AuthCard>
        <AuthCard.Header title="Welcome back" description="Sign in to continue." />
      </AuthCard>,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Welcome back" })).toBeInTheDocument();
    expect(screen.getByText("Sign in to continue.")).toBeInTheDocument();
  });

  it("colors the icon badge by the state it reports", () => {
    const { container, rerender } = render(
      <AuthCard>
        <AuthCard.Header icon={Mail} title="Check your email" description="We sent a link." />
      </AuthCard>,
    );
    const badge = () => container.querySelector("svg")?.parentElement;
    expect(badge()).toHaveClass("text-forge-deep");

    rerender(
      <AuthCard>
        <AuthCard.Header icon={XCircle} tone="danger" title="Verification failed" description="Try again." />
      </AuthCard>,
    );
    expect(badge()).toHaveClass("text-destructive");
  });
});
