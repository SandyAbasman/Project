import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Login from "../../../src/pages/auth/Login";

// Mock Redux hooks
const mockLogin = vi.fn();
const mockResendOtp = vi.fn();
vi.mock("../../../src/redux/authSlice", () => ({
  useLoginUserMutation: () => [mockLogin, { isLoading: false }],
  useResendOtpMutation: () => [mockResendOtp],
}));

// Mock toast
vi.mock("react-toastify", () => ({
  toast: { error: vi.fn(), success: vi.fn() },
}));

// Mock child components that may have complex dependencies
vi.mock("../../../src/components/GoogleLogin", () => ({
  default: () => <div data-testid="google-login">Google Login</div>,
}));
vi.mock("../../../src/components/FacebookLoginButton", () => ({
  default: () => <div data-testid="facebook-login">Facebook Login</div>,
}));

describe("Login", () => {
  beforeEach(() => {
    mockLogin.mockClear();
    mockResendOtp.mockClear();
  });

  it("renders login form with email and password fields", () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );
    expect(
      screen.getByPlaceholderText(/Please enter your email address/i)
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/Enter your password/i)
    ).toBeInTheDocument();
  });

  it("renders login button", () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );
    expect(screen.getByRole("button", { name: /Login/i })).toBeInTheDocument();
  });

  it("does not call login API when form has invalid email", async () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );
    const emailInput = screen.getByPlaceholderText(
      /Please enter your email address/i
    );
    const passwordInput = screen.getByPlaceholderText(/Enter your password/i);
    const submitButton = screen.getByRole("button", { name: /Login/i });

    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.blur(emailInput);
    fireEvent.change(passwordInput, { target: { value: "Password123" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockLogin).not.toHaveBeenCalled();
    });
  });
});
