const getSubCategoryPriority = (lower: string): number => {
  if (lower.includes("(administration)")) return 0;
  if (lower.includes("(communication)")) return 1;
  if (lower.includes("(operations)")) return 2;
  if (lower.includes("(external affairs)")) return 3;
  return 0;
};

export const getDesignationPriority = (designation: string | null): number => {
  if (!designation) return 9999;
  const lower = designation.toLowerCase().trim();
  const sub = getSubCategoryPriority(lower);

  if (lower === "president") return 0;
  if (lower.startsWith("general secretary")) return 10 + sub;
  if (lower.startsWith("senior vice president")) return 20 + sub;
  if (lower.startsWith("vice president")) return 30 + sub;
  if (lower.startsWith("assistant general secretary")) return 40 + sub;
  if (lower.startsWith("deputy treasurer")) return 60 + sub;
  if (lower.startsWith("treasurer")) return 50 + sub;
  if (lower.startsWith("joint secretary")) return 70 + sub;
  if (lower.startsWith("deputy organizing secretary")) return 110 + sub;
  if (lower.startsWith("deputy publication secretary")) return 120 + sub;
  if (lower.startsWith("deputy print media secretary")) return 130 + sub;
  if (lower.startsWith("organizing secretary")) return 80 + sub;
  if (lower.startsWith("publication secretary")) return 90 + sub;
  if (lower.startsWith("print media secretary")) return 100 + sub;
  if (lower.includes("office secretary")) return 140 + sub;

  return 500;
};

// ── Sub-executive sorting helpers ──
// Designations follow the pattern: "Head of X", "Deputy Head of X", "Assistant Head of X"

export const getSubExecutiveDepartment = (designation: string | null): string => {
  if (!designation) return "";
  const match = designation.trim().match(/\(([^)]+)\)/);
  return match ? match[1].trim() : designation.trim();
};

export const getSubExecutiveRolePriority = (designation: string | null): number => {
  if (!designation) return 99;
  const lower = designation.toLowerCase().trim();
  if (lower.startsWith("assistant head of")) return 3;
  if (lower.startsWith("deputy head of")) return 2;
  if (lower.startsWith("head of")) return 1;
  return 99;
};

export const getPanelPriority = (panel: string): number => {
  switch (panel) {
    case "executive":
      return 1;
    case "sub_executive":
      return 2;
    case "executive_member":
      return 3;
    case "general_member":
      return 4;
    default:
      return 100;
  }
};
