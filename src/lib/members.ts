export const getDesignationPriority = (designation: string | null): number => {
  if (!designation) return 1000;
  const lower = designation.toLowerCase();

  if (lower === "president") return 1;
  if (lower.startsWith("general secretary")) return 2;
  if (lower.includes("vice")) return 3;
  if (lower.startsWith("head of")) return 3;
  if (lower.includes("director")) return 4;
  if (lower.includes("secretary")) return 5;
  if (lower.includes("treasurer")) return 6;
  if (lower.includes("manager")) return 7;
  if (lower.includes("coordinator")) return 8;
  if (lower.includes("officer")) return 9;
  if (lower.includes("chief")) return 1;
  if (lower.includes("advisor")) return 2;
  if (lower.includes("moderator")) return 3;

  return 100;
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
