export function normalizeProjectStatus(project) {
  const raw = String(project?.status ?? "")
    .toLowerCase()
    .replace(/\s+/g, "_");
  if (raw === "in_progress" || raw === "in-progress") return "ongoing";
  if (raw === "completed") return "completed";
  if (raw === "on_hold" || raw === "paused" || raw === "hold") return "on_hold";
  return raw || "ongoing";
}

export function getProjectDueIso(project) {
  const job = project?.job;
  return (
    job?.application_deadline ||
    job?.deadline ||
    job?.closing_date ||
    project?.expected_end_date ||
    project?.due_date ||
    null
  );
}

/** e.g. "Due 7 months ago" / "Due in 12 days" */
export function formatProjectDueLabel(iso) {
  if (!iso) return null;
  const parsed = new Date(iso);
  const end = parsed.getTime();
  if (Number.isNaN(end)) return null;
  const now = Date.now();
  const diffDays = Math.round((end - now) / 86400000);

  if (diffDays > 0) {
    if (diffDays >= 60) {
      const m = Math.round(diffDays / 30);
      return `Due in ${m} month${m !== 1 ? "s" : ""}`;
    }
    return `Due in ${diffDays} day${diffDays !== 1 ? "s" : ""}`;
  }
  if (diffDays === 0) return "Due today";

  const ago = Math.abs(diffDays);
  if (ago < 60) {
    return `Due ${ago} day${ago !== 1 ? "s" : ""} ago`;
  }
  const months = Math.round(ago / 30);
  return `Due ${months} month${months !== 1 ? "s" : ""} ago`;
}

export function getProjectProgressPercent(project) {
  const n = project?.progress ?? project?.progress_percentage ?? project?.completion_percentage;
  if (typeof n === "number" && !Number.isNaN(n)) {
    return Math.min(100, Math.max(0, Math.round(n)));
  }
  if (normalizeProjectStatus(project) === "completed") return 100;
  const updates = project?.updates?.length ?? 0;
  if (updates === 0) return 15;
  return Math.min(95, 25 + updates * 12);
}

export function stripJobDescriptionSnippet(htmlOrText, maxLen = 140) {
  const raw = String(htmlOrText ?? "");
  const text = raw.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (!text) return "";
  return text.length > maxLen ? `${text.slice(0, maxLen).trim()}…` : text;
}

export function formatUpdateTimestamp(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function getLatestUpdate(project) {
  const list = project?.updates;
  if (!Array.isArray(list) || list.length === 0) return null;
  return [...list].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at),
  )[0];
}
