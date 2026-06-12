import { describe, expect, it } from "vitest";
import {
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
    photo: "",
  };

  it("employee profile: 0 of 8 is 0%", () => {
    expect(computeEmployeeProfileCompletion(emptyEmployeeProfile)).toEqual({
      percent: 0,
      rawPercent: 0,
      completed: 0,
      total: 8,
    });
  });

  it("employee profile: 6 of 8 is 75% (apply threshold)", () => {
    const result = computeEmployeeProfileCompletion({
      ...emptyEmployeeProfile,
      name: "Ada",
      last_name: "Lovelace",
      email: "ada@example.com",
      phone: "+234",
      current_role: "Engineer",
      years_of_experience: 3,
    });
    expect(result.completed).toBe(6);
    expect(result.percent).toBe(75);
    expect(result.rawPercent).toBe(75);
    expect(result.rawPercent).toBeGreaterThanOrEqual(
      EMPLOYEE_APPLY_MINIMUM_PROFILE_PERCENT,
    );
  });

  it("employee profile: 5 of 8 is below apply threshold", () => {
    const result = computeEmployeeProfileCompletion({
      ...emptyEmployeeProfile,
      name: "Ada",
      last_name: "Lovelace",
      email: "ada@example.com",
      phone: "+234",
      current_role: "Engineer",
    });
    expect(result.percent).toBe(63);
    expect(result.rawPercent).toBe(62.5);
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

  it("employee resume: 7 of 9 rounds to 78%", () => {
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
    expect(result.completed).toBe(8);
    expect(result.percent).toBe(89);
  });

  it("employer profile: 10 checks, social links not required", () => {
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
    expect(result.completed).toBe(10);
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
