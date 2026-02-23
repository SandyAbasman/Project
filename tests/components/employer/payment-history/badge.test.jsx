import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "../../../../src/components/employer/payment-history/badge";

describe("Badge (payment-history)", () => {
  it("renders children", () => {
    render(<Badge>Paid</Badge>);
    expect(screen.getByText("Paid")).toBeInTheDocument();
  });

  it("applies paid variant by default", () => {
    const { container } = render(<Badge>Paid</Badge>);
    const span = container.querySelector("span");
    expect(span).toHaveClass("bg-green-100", "text-green-800");
  });

  it("applies pending variant when specified", () => {
    const { container } = render(<Badge variant="pending">Pending</Badge>);
    const span = container.querySelector("span");
    expect(span).toHaveClass("bg-orange-100", "text-orange-800");
  });

  it("applies custom className", () => {
    const { container } = render(
      <Badge className="ml-2">Custom</Badge>
    );
    const span = container.querySelector("span");
    expect(span).toHaveClass("ml-2");
  });
});
