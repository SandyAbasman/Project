import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import RedirectIfAuthenticated from "../../src/middleware/RedirectIfAuthenticated";

// Mock useNavigate to capture navigation calls
const mockNavigate = vi.fn();
vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const TestWrapper = ({ children }) => (
  <MemoryRouter>
    {children}
  </MemoryRouter>
);

describe("RedirectIfAuthenticated", () => {
  beforeEach(() => {
    localStorage.clear();
    mockNavigate.mockClear();
  });

  it("renders children when user is not authenticated", () => {
    render(
      <TestWrapper>
        <RedirectIfAuthenticated>
          <div>Login Form</div>
        </RedirectIfAuthenticated>
      </TestWrapper>
    );
    expect(screen.getByText("Login Form")).toBeInTheDocument();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it("redirects to employee dashboard when user_class is employee", () => {
    localStorage.setItem(
      "userData",
      JSON.stringify({ user_class: "employee", access_token: "token" })
    );
    render(
      <TestWrapper>
        <RedirectIfAuthenticated>
          <div>Login Form</div>
        </RedirectIfAuthenticated>
      </TestWrapper>
    );
    expect(mockNavigate).toHaveBeenCalledWith("/employee/dashboard", {
      replace: true,
    });
  });

  it("redirects to employer dashboard when user_class is employer", () => {
    localStorage.setItem(
      "userData",
      JSON.stringify({ user_class: "employer", access_token: "token" })
    );
    render(
      <TestWrapper>
        <RedirectIfAuthenticated>
          <div>Login Form</div>
        </RedirectIfAuthenticated>
      </TestWrapper>
    );
    expect(mockNavigate).toHaveBeenCalledWith("/employer/dashboard", {
      replace: true,
    });
  });

  it("redirects to admin dashboard when user_class is admin", () => {
    localStorage.setItem(
      "userData",
      JSON.stringify({ user_class: "admin", access_token: "token" })
    );
    render(
      <TestWrapper>
        <RedirectIfAuthenticated>
          <div>Login Form</div>
        </RedirectIfAuthenticated>
      </TestWrapper>
    );
    expect(mockNavigate).toHaveBeenCalledWith("/admin/dashboard", {
      replace: true,
    });
  });
});
