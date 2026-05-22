import { describe, expect, it } from "vitest";
import {
  collectMissingFieldLabels,
  formatValidationToastMessage,
  EDIT_EMPLOYER_PROFILE_FIELD_LABELS,
  EDIT_PROFILE_FIELD_LABELS,
  EDIT_RESUME_FIELD_LABELS,
} from "../../src/utils/formValidationToast";

describe("formValidationToast", () => {
  it("formats employer profile missing fields", () => {
    const errors = {
      companyName: "Company name is required",
      industry: "Industry is required",
    };
    expect(
      formatValidationToastMessage(errors, EDIT_EMPLOYER_PROFILE_FIELD_LABELS),
    ).toBe("Missing fields: Company name, Industry");
  });

  it("formats top-level profile missing fields", () => {
    const errors = {
      name: "First name is required",
      phone: "Phone number is required",
    };
    expect(formatValidationToastMessage(errors, EDIT_PROFILE_FIELD_LABELS)).toBe(
      "Missing fields: First name, Phone number",
    );
  });

  it("formats nested resume missing fields with entry index", () => {
    const errors = {
      bio: "Bio is required",
      job_experience: [{ job_title: "Job title is required" }],
    };
    expect(formatValidationToastMessage(errors, EDIT_RESUME_FIELD_LABELS)).toBe(
      "Missing fields: Biography, Job experience 1: Job title",
    );
  });

  it("deduplicates repeated labels", () => {
    const errors = {
      education: [
        { university: "University is required" },
        { university: "University is required" },
      ],
    };
    expect(collectMissingFieldLabels(errors, EDIT_RESUME_FIELD_LABELS)).toEqual([
      "Education 1: University",
      "Education 2: University",
    ]);
  });
});
