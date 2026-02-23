import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import EmptyState from "../../src/components/EmptyState";

describe("EmptyState", () => {
  it("renders title and subTitle", () => {
    render(
      <EmptyState
        title="No jobs found"
        subTitle="Try adjusting your search"
        img="/placeholder.svg"
        description="Empty"
        subDescription="Nothing here"
      />
    );
    expect(screen.getByText("No jobs found")).toBeInTheDocument();
    expect(screen.getByText("Try adjusting your search")).toBeInTheDocument();
  });

  it("renders description and subDescription", () => {
    render(
      <EmptyState
        title="Title"
        subTitle="Sub"
        img="/img.png"
        description="Main description"
        subDescription="Secondary text"
      />
    );
    expect(screen.getByText("Main description")).toBeInTheDocument();
    expect(screen.getByText("Secondary text")).toBeInTheDocument();
  });

  it("renders image with correct src", () => {
    render(
      <EmptyState
        title="Title"
        subTitle="Sub"
        img="/custom-image.png"
        description="Desc"
        subDescription="SubDesc"
      />
    );
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/custom-image.png");
  });

  it("renders children when provided", () => {
    render(
      <EmptyState
        title="Title"
        subTitle="Sub"
        img="/img.png"
        description="Desc"
        subDescription="SubDesc"
      >
        <button>Action Button</button>
      </EmptyState>
    );
    expect(screen.getByRole("button", { name: "Action Button" })).toBeInTheDocument();
  });
});
