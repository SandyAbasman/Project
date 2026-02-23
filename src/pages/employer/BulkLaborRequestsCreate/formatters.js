export const formatRoleLabel = (value) => {
  if (!value) return "";
  return value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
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
