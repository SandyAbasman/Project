import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatusBadge } from "../../src/components/status-badge";

describe("StatusBadge", () => {
  it("renders Approved for approved status", () => {
    render(<StatusBadge status="approved" />);
    expect(screen.getByText("Approved")).toBeInTheDocument();
  });

  it("renders Rejected for rejected status", () => {
    render(<StatusBadge status="rejected" />);
    expect(screen.getByText("Rejected")).toBeInTheDocument();
  });

  it("renders Pending for pending status", () => {
    render(<StatusBadge status="pending" />);
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("renders raw status for unknown status", () => {
    render(<StatusBadge status="custom-status" />);
    expect(screen.getByText("custom-status")).toBeInTheDocument();
  });

  it("applies correct styles for approved status", () => {
    const { container } = render(<StatusBadge status="approved" />);
    const span = container.querySelector("span");
    expect(span).toHaveClass("text-green-700", "bg-green-50");
  });

  it("applies correct styles for rejected status", () => {
    const { container } = render(<StatusBadge status="rejected" />);
    const span = container.querySelector("span");
    expect(span).toHaveClass("text-red-700", "bg-red-50");
  });
});
