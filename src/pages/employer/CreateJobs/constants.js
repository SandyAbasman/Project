import { nigerianStates } from "../../../utils/constant";
import constructionProfessionalsData from "../../../data/construction-professionals.json";

const allRoles = [
  ...(constructionProfessionalsData.constructionProfessionals ?? []),
  ...(constructionProfessionalsData.artisans ?? []),
  ...(constructionProfessionalsData.plantEquipmentOperators ?? []),
  ...(constructionProfessionalsData.alliedServices ?? []),
];
export const JOB_ROLE_SUGGESTIONS = [...new Set(allRoles)].sort((a, b) => a.localeCompare(b));

/**
 * Location options for Create Job form: 36 states of Nigeria.
 * value: slug for API (lowercase, spaces → underscore)
 * label: display name from shared constant
 */
export const LOCATION_OPTIONS = nigerianStates.map((state) => ({
  value: state.toLowerCase().replace(/\s+/g, "_"),
  label: state,
}));
