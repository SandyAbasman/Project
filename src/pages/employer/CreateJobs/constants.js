import { nigerianStates } from "../../../utils/constant";

/**
 * Location options for Create Job form: 36 states of Nigeria.
 * value: slug for API (lowercase, spaces → underscore)
 * label: display name from shared constant
 */
export const LOCATION_OPTIONS = nigerianStates.map((state) => ({
  value: state.toLowerCase().replace(/\s+/g, "_"),
  label: state,
}));
