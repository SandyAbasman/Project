import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AuthTitle from "../../../src/pages/auth/AuthTitle";

describe("AuthTitle", () => {
  it("renders Uwa brand name", () => {
    render(<AuthTitle title="Sign In" subTitle="Welcome back" />);
    expect(screen.getByText("Uwa")).toBeInTheDocument();
  });

  it("renders title prop", () => {
    render(<AuthTitle title="Create Account" subTitle="Join us" />);
    expect(screen.getByText("Create Account")).toBeInTheDocument();
  });

  it("renders subTitle prop", () => {
    render(<AuthTitle title="Title" subTitle="Subtitle text here" />);
    expect(screen.getByText("Subtitle text here")).toBeInTheDocument();
  });
});
