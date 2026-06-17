/** Shared profile / resume completion checks and percent helpers (employee + employer). */

export function normalizeListResponse(raw) {
  if (Array.isArray(raw)) return raw.filter(Boolean);
  if (Array.isArray(raw?.results)) return raw.results.filter(Boolean);
  if (Array.isArray(raw?.data)) return raw.data.filter(Boolean);
  return [];
}

function computePercent(checks, ...args) {
  const total = checks.length;
  const completed = checks.filter((check) => check(...args)).length;
  const rawPercent = total === 0 ? 0 : (completed / total) * 100;
  return {
    percent: Math.round(rawPercent),
    rawPercent,
    completed,
    total,
  };
}

export const EMPLOYEE_PROFILE_COMPLETION_CHECKS = [
  (profile) => String(profile?.name ?? "").trim() !== "",
  (profile) => String(profile?.last_name ?? "").trim() !== "",
  (profile) => String(profile?.email ?? "").trim() !== "",
  (profile) =>
    String(profile?.phone ?? profile?.phone_number ?? "").trim() !== "",
  (profile) => String(profile?.current_role ?? "").trim() !== "",
  (profile) =>
    profile?.years_of_experience !== null &&
    profile?.years_of_experience !== undefined &&
    String(profile?.years_of_experience ?? "").trim() !== "",
  (profile) => typeof profile?.can_start_immediately === "boolean",
];

export const EMPLOYEE_RESUME_COMPLETION_CHECKS = [
  (profile) => String(profile?.name ?? "").trim() !== "",
  (profile) => String(profile?.last_name ?? "").trim() !== "",
  (profile) => String(profile?.current_role ?? "").trim() !== "",
  (profile) => String(profile?.bio ?? "").trim() !== "",
  (profile) => String(profile?.email ?? "").trim() !== "",
  (profile) =>
    String(profile?.phone ?? profile?.phone_number ?? "").trim() !== "",
  (profile) => String(profile?.cv ?? "").trim() !== "",
  (_profile, experience) => normalizeListResponse(experience).length > 0,
  (_profile, _experience, education) =>
    normalizeListResponse(education).length > 0,
];

/**
 * Minimum profile % before an employee can open the job application form.
 * Resume completion is tracked separately and does not gate job applications.
 */
export const EMPLOYEE_APPLY_MINIMUM_PROFILE_PERCENT = 75;
export const EMPLOYEE_APPLY_MINIMUM_RESUME_PERCENT = 75;

export function computeEmployeeProfileCompletion(profile) {
  return computePercent(EMPLOYEE_PROFILE_COMPLETION_CHECKS, profile);
}

export function computeEmployeeResumeCompletion(profile, experience, education) {
  const hasUploadedCv = String(profile?.cv ?? "").trim() !== "";
  if (hasUploadedCv) {
    return {
      percent: 100,
      rawPercent: 100,
      completed: EMPLOYEE_RESUME_COMPLETION_CHECKS.length,
      total: EMPLOYEE_RESUME_COMPLETION_CHECKS.length,
    };
  }

  return computePercent(
    EMPLOYEE_RESUME_COMPLETION_CHECKS,
    profile,
    experience,
    education,
  );
}

export function canEmployeeApplyForJob(profile, experience, education) {
  const profileCompletion = computeEmployeeProfileCompletion(profile);
  if (profileCompletion.rawPercent < EMPLOYEE_APPLY_MINIMUM_PROFILE_PERCENT) {
    return false;
  }

  const hasUploadedCv = String(profile?.cv ?? "").trim() !== "";
  if (hasUploadedCv) return true;

  const resumeCompletion = computeEmployeeResumeCompletion(
    profile,
    experience,
    education,
  );

  return resumeCompletion.rawPercent >= EMPLOYEE_APPLY_MINIMUM_RESUME_PERCENT;
}

/**
 * Employer profile % — matches required Edit Profile fields.
 * Social links and profile photo are optional and are not counted.
 */
export const EMPLOYER_PROFILE_COMPLETION_CHECKS = [
  (profile) => String(profile?.name ?? "").trim() !== "",
  (profile) => String(profile?.last_name ?? "").trim() !== "",
  (profile) => String(profile?.email ?? "").trim() !== "",
  (profile) =>
    String(profile?.phone ?? profile?.phone_number ?? "").trim() !== "",
  (profile) => String(profile?.company_name ?? "").trim() !== "",
  (profile) => String(profile?.company_description ?? "").trim() !== "",
  (profile) => String(profile?.company_size ?? "").trim() !== "",
  (profile) => String(profile?.location ?? "").trim() !== "",
  (profile) => String(profile?.industry ?? "").trim() !== "",
];

export function computeEmployerProfileCompletion(profile) {
  return computePercent(EMPLOYER_PROFILE_COMPLETION_CHECKS, profile);
}

/** Fields required on employer profile before Submit For Approval on Create Job. */
export function isEmployerProfileCompleteForJobSubmit(profile) {
  const hasValue = (v) => String(v ?? "").trim() !== "";
  return [
    profile?.name,
    profile?.last_name,
    profile?.phone ?? profile?.phone_number,
    profile?.company_name,
    profile?.company_description,
    profile?.company_size,
    profile?.location,
    profile?.industry,
  ].every(hasValue);
}
