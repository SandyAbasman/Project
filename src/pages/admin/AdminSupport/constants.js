export const CATEGORY_OPTIONS = ["All Categories", "technical", "billing", "account"];
export const STATUS_OPTIONS = ["All Statuses", "open", "resolved", "in_progress", "pending"];
export const PRIORITY_OPTIONS = ["All Priorities", "urgent", "high", "medium", "low"];

export const SUPPORT_STATUS_OPTIONS = ["open", "resolved", "in_progress", "closed"];
export const SUPPORT_PRIORITY_OPTIONS = ["urgent", "high", "medium", "low"];

export const getStatusBgColor = (status) => {
  switch (status?.toLowerCase()) {
    case "open":
      return "bg-[#E7F1FF] text-secondary-20";
    case "resolved":
      return "bg-[#E5F7E9] text-success-30";
    case "in_progress":
      return "bg-[#FFEE97] text-secondary-10";
    case "closed":
      return "bg-neutral-90 text-neutral-40";
    default:
      return "bg-neutral-90 text-neutral-40";
  }
};

export const getPriorityBgColor = (priority) => {
  switch (priority?.toLowerCase()) {
    case "urgent":
      return "bg-red-200";
    case "high":
      return "bg-orange-200";
    case "medium":
      return "bg-yellow-200";
    case "low":
      return "bg-green-200 text-success-40";
    default:
      return "bg-gray-300";
  }
};
