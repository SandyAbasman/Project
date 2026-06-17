import { describe, expect, it } from "vitest";
import {
  canEmployeeApplyForJob,
  computeEmployeeProfileCompletion,
  computeEmployeeResumeCompletion,
  computeEmployerProfileCompletion,
  EMPLOYEE_APPLY_MINIMUM_PROFILE_PERCENT,
  isEmployerProfileCompleteForJobSubmit,
} from "../../src/utils/profileCompletion";

describe("profileCompletion", () => {
  const emptyEmployeeProfile = {
    name: "",
    last_name: "",
    email: "",
    phone: "",
    current_role: "",
    years_of_experience: "",
    can_start_immediately: undefined,
  };

  it("employee profile: 0 of 7 is 0%", () => {
    expect(computeEmployeeProfileCompletion(emptyEmployeeProfile)).toEqual({
      percent: 0,
      rawPercent: 0,
      completed: 0,
      total: 7,
    });
  });

  it("employee profile: 6 of 7 rounds to 86% (apply threshold)", () => {
    const result = computeEmployeeProfileCompletion({
      ...emptyEmployeeProfile,
      name: "Ada",
      last_name: "Lovelace",
      email: "ada@example.com",
      // leave phone empty so it's 6/7
      current_role: "Engineer",
      years_of_experience: 3,
      can_start_immediately: false,
    });
    expect(result.completed).toBe(6);
    expect(result.percent).toBe(86);
    expect(result.rawPercent).toBeCloseTo(85.714, 2);
    expect(result.rawPercent).toBeGreaterThanOrEqual(
      EMPLOYEE_APPLY_MINIMUM_PROFILE_PERCENT,
    );
  });

  it("employee profile: 5 of 7 is below apply threshold", () => {
    const result = computeEmployeeProfileCompletion({
      ...emptyEmployeeProfile,
      name: "Ada",
      last_name: "Lovelace",
      email: "ada@example.com",
      phone: "+234",
      current_role: "Engineer",
    });
    expect(result.percent).toBe(71);
    expect(result.rawPercent).toBeCloseTo(71.428, 2);
    expect(result.rawPercent).toBeLessThan(EMPLOYEE_APPLY_MINIMUM_PROFILE_PERCENT);
  });

  it("employee profile: years_of_experience 0 counts as filled", () => {
    const result = computeEmployeeProfileCompletion({
      ...emptyEmployeeProfile,
      years_of_experience: 0,
      can_start_immediately: false,
    });
    expect(result.completed).toBe(2);
  });

  it("employee resume: 100% when CV is uploaded", () => {
    const result = computeEmployeeResumeCompletion(
      {
        name: "A",
        last_name: "B",
        current_role: "C",
        bio: "Bio",
        email: "e@x.com",
        phone: "1",
        cv: "cv.pdf",
      },
      [],
      [{ id: 1 }],
    );
    expect(result.completed).toBe(9);
    expect(result.percent).toBe(100);
    expect(result.rawPercent).toBe(100);
  });

  it("employee resume: computed from fields when CV is not uploaded", () => {
    const result = computeEmployeeResumeCompletion(
      {
        name: "A",
        last_name: "B",
        current_role: "C",
        bio: "Bio",
        email: "e@x.com",
        phone: "1",
        cv: "",
      },
      [],
      [{ id: 1 }],
    );
    expect(result.completed).toBe(7);
    expect(result.percent).toBe(78);
  });

  it("employee apply gate: true when profile meets minimum and CV is uploaded", () => {
    const result = canEmployeeApplyForJob(
      {
        ...emptyEmployeeProfile,
        name: "Ada",
        last_name: "Lovelace",
        email: "ada@example.com",
        phone: "+234",
        current_role: "Engineer",
        years_of_experience: 3,
        cv: "resume.pdf",
      },
      [],
      [],
    );
    expect(result).toBe(true);
  });

  it("employee apply gate: true when profile and resume meet minimums", () => {
    const result = canEmployeeApplyForJob(
      {
        ...emptyEmployeeProfile,
        name: "Ada",
        last_name: "Lovelace",
        email: "ada@example.com",
        phone: "+234",
        current_role: "Engineer",
        years_of_experience: 3,
      },
      [{ id: 1 }],
      [{ id: 1 }],
    );
    expect(result).toBe(true);
  });

  it("employee apply gate: false when no CV and thresholds not met", () => {
    const result = canEmployeeApplyForJob(
      {
        ...emptyEmployeeProfile,
        name: "Ada",
        email: "ada@example.com",
      },
      [],
      [],
    );
    expect(result).toBe(false);
  });

  it("employee apply gate: false when CV exists but profile minimum is not met", () => {
    const result = canEmployeeApplyForJob(
      {
        ...emptyEmployeeProfile,
        name: "Ada",
        cv: "resume.pdf",
      },
      [],
      [],
    );
    expect(result).toBe(false);
  });

  it("employer profile: 9 checks, social links and photo not required", () => {
    const result = computeEmployerProfileCompletion({
      name: "Jane",
      last_name: "Doe",
      email: "j@co.com",
      phone: "123",
      company_name: "Acme",
      company_description: "We build",
      company_size: "1-10",
      location: "lagos",
      industry: "Construction",
      photo: "https://cdn.example/photo.jpg",
      linkedin: "",
      twitter: "",
      facebook: "",
    });
    expect(result.completed).toBe(9);
    expect(result.percent).toBe(100);
  });

  it("employer job submit gate: 8 fields, email and photo not required", () => {
    expect(
      isEmployerProfileCompleteForJobSubmit({
        name: "Jane",
        last_name: "Doe",
        phone: "123",
        company_name: "Acme",
        company_description: "Desc",
        company_size: "1-10",
        location: "lagos",
        industry: "Construction",
        email: "",
        photo: "",
      }),
    ).toBe(true);

    expect(
      isEmployerProfileCompleteForJobSubmit({
        name: "Jane",
        last_name: "Doe",
        phone: "123",
        company_name: "Acme",
        company_description: "",
        company_size: "1-10",
        location: "lagos",
        industry: "Construction",
      }),
    ).toBe(false);
  });
});
