import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Button, { ButtonBase } from "../../src/components/Button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Submit</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("applies custom className", () => {
    render(<Button className="custom-class">Button</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("custom-class");
  });

  it("passes through additional props", () => {
    render(<Button data-testid="my-btn" disabled>Disabled</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("data-testid", "my-btn");
  });

  it("variant unstyled applies no primary/outline recipe (only base + className)", () => {
    render(
      <Button variant="unstyled" className="rounded-full bg-red-500">
        Plain
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Plain" });
    expect(button).toHaveClass("bg-red-500");
    expect(button).not.toHaveClass("bg-primary-40");
    expect(button).not.toHaveClass("border-[#466804]");
  });

  it("warns in dev for unknown variant and falls back to primary", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(<Button variant="ghost">Ghost</Button>);
    expect(warn).toHaveBeenCalled();
    const button = screen.getByRole("button", { name: "Ghost" });
    expect(button).toHaveClass("bg-primary-40");
    warn.mockRestore();
  });
});

describe("ButtonBase", () => {
  it("renders with only base layout classes and custom className", () => {
    render(<ButtonBase className="border border-black px-2">Base</ButtonBase>);
    const button = screen.getByRole("button", { name: "Base" });
    expect(button).toHaveClass("inline-flex");
    expect(button).toHaveClass("border-black");
    expect(button).not.toHaveClass("bg-primary-40");
  });
});
