import { describe, it, expect } from "vitest";
import { jobsSkill, nigerianStates } from "../../src/utils/constant";

describe("constant utils", () => {
  describe("jobsSkill", () => {
    it("is an array of job skills", () => {
      expect(Array.isArray(jobsSkill)).toBe(true);
      expect(jobsSkill).toContain("software");
      expect(jobsSkill).toContain("design");
    });
  });

  describe("nigerianStates", () => {
    it("contains all 37 Nigerian states and FCT", () => {
      expect(nigerianStates).toHaveLength(37);
    });

    it("includes Lagos and Abuja (FCT)", () => {
      expect(nigerianStates).toContain("Lagos");
      expect(nigerianStates).toContain("Federal Capital Territory");
    });

    it("is an array of strings", () => {
      nigerianStates.forEach((state) => {
        expect(typeof state).toBe("string");
        expect(state.length).toBeGreaterThan(0);
      });
    });
  });
});
