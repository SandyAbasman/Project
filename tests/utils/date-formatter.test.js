import { describe, it, expect } from "vitest";
import {
  formatDate,
  formatNigeriaTime,
  formatToNaira,
  formatAmount,
} from "../../src/utils/date-formatter";

describe("date-formatter utils", () => {
  describe("formatDate", () => {
    it("formats ISO date string to locale date", () => {
      const result = formatDate("2025-02-13T10:00:00.000Z");
      expect(result).toMatch(/February 13, 2025/);
    });

    it("handles different locales", () => {
      const result = formatDate("2025-02-13", "en-GB");
      expect(result).toMatch(/13/);
      expect(result).toMatch(/2025/);
    });
  });

  describe("formatNigeriaTime", () => {
    it("formats time in Nigeria timezone", () => {
      const result = formatNigeriaTime("2025-02-13T14:30:00.000Z");
      expect(result).toMatch(/\d{1,2}:\d{2}\s*(AM|PM)/);
    });
  });

  describe("formatToNaira", () => {
    it("formats number as Nigerian Naira currency", () => {
      const result = formatToNaira(1000);
      expect(result).toContain("1,000");
      // NGN can be displayed as ₦ symbol or "NGN" depending on locale
      expect(result).toMatch(/NGN|₦/);
    });

    it("handles undefined/null gracefully", () => {
      expect(formatToNaira(undefined)).toBeUndefined();
    });
  });

  describe("formatAmount", () => {
    it("formats amount with locale string", () => {
      const result = formatAmount(50000);
      // Locale may use comma or period as thousands separator
      expect(result).toMatch(/50[,.]000/);
    });
  });
});
