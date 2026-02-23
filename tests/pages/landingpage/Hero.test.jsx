import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Hero from "../../../src/pages/landingpage/Hero";

describe("Hero", () => {
  it("renders main headline", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );
    expect(screen.getByText(/Build Your/)).toBeInTheDocument();
    expect(screen.getByText(/Future/)).toBeInTheDocument();
    expect(screen.getByText(/Construction/)).toBeInTheDocument();
  });

  it("renders Find Jobs and Post A Job buttons", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );
    expect(screen.getByRole("button", { name: /Find Jobs/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Post A Job/i })).toBeInTheDocument();
  });

  it("renders platform description", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/Join a platform that connects skilled professionals/)
    ).toBeInTheDocument();
  });

  it("renders stats (10k+, 95%, 50k+)", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );
    expect(screen.getByText("10k+")).toBeInTheDocument();
    expect(screen.getByText("95%")).toBeInTheDocument();
    expect(screen.getByText("50k+")).toBeInTheDocument();
  });
});
