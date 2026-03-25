/** Title case for job role labels (underscores → spaces; each word normalized). */
export const formatRoleLabel = (value) => {
  if (value == null || value === "") return "";
  const normalized = String(value).trim().replace(/_/g, " ");
  if (!normalized) return "";
  return normalized
    .split(/\s+/)
    .map((word) => {
      if (!word) return word;
      if (word.includes("-")) {
        return word
          .split("-")
          .map((part) =>
            part ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : part
          )
          .join("-");
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
};

/** Title case each segment in a comma-separated roles string (e.g. table cell / summary). */
export const formatRolesRequestedDisplay = (value) => {
  if (value == null || value === "" || value === "—") return "—";
  const parts = String(value)
    .split(",")
    .map((s) => formatRoleLabel(s.trim()))
    .filter(Boolean);
  return parts.length ? parts.join(", ") : "—";
};

export const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};

export const formatDuration = (value) => {
  if (value == null || value === "") return "—";
  const n = Number(value);
  if (!Number.isNaN(n) && n >= 0) return `${n} Day${n !== 1 ? "s" : ""}`;
  const d = new Date(value);
  if (!Number.isNaN(d.getTime())) return formatDate(value);
  return "—";
};

export const formatLocation = (value) => {
  if (value == null || value === "") return "";
  return value
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};
