import { describe, it, expect, beforeEach, vi } from "vitest";
import { getToken, removeToken } from "../../src/utils/token";

describe("token utils", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("getToken", () => {
    it("returns access_token from userData in localStorage", () => {
      const mockUserData = {
        access_token: "test-jwt-token-123",
        user_class: "employee",
        userId: 1,
      };
      localStorage.setItem("userData", JSON.stringify(mockUserData));

      expect(getToken()).toBe("test-jwt-token-123");
    });

    it("returns undefined when userData is not in localStorage", () => {
      expect(getToken()).toBeUndefined();
    });

    it("returns undefined when userData exists but has no access_token", () => {
      localStorage.setItem(
        "userData",
        JSON.stringify({ user_class: "employee" })
      );
      expect(getToken()).toBeUndefined();
    });
  });

  describe("removeToken", () => {
    it("removes userData from localStorage", () => {
      localStorage.setItem(
        "userData",
        JSON.stringify({ access_token: "token", user_class: "employee" })
      );
      removeToken();
      expect(localStorage.getItem("userData")).toBeNull();
    });
  });
});
