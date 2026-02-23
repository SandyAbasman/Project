import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Completed from "../../../src/pages/auth/Completed";

describe("Completed", () => {
  it("renders account setup completed title", () => {
    render(
      <MemoryRouter>
        <Completed />
      </MemoryRouter>
    );
    expect(screen.getByText("Account Setup Completed")).toBeInTheDocument();
  });

  it("renders success message", () => {
    render(
      <MemoryRouter>
        <Completed />
      </MemoryRouter>
    );
    expect(
      screen.getByText("Account verified successfully")
    ).toBeInTheDocument();
  });

  it("renders Continue to Login link", () => {
    render(
      <MemoryRouter>
        <Completed />
      </MemoryRouter>
    );
    const link = screen.getByRole("link", { name: /Continue to Login/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/login");
  });
});
