import { Member } from "@/components/MembersPage";

// Panel priority map
const getPanelPriority = (panel: string): number => {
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
      return 100; // advisory or unknown
  }
};

const getDesignationPriority = (designation: string | null): number => {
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
  //advisory panel
  if (lower.includes("chief patron")) return 1;
  if (lower.includes("chief advisor")) return 2;
  if (lower.includes("advisor")) return 3;
  if (lower.includes("co moderator")) return 5;
  if (lower.includes("moderator")) return 4;

  return 100;
};

// ✅ Enhanced sorting with optional panel awareness
export const sortMembersByDesignation = (
  members: Member[],
  panel: string = "all"
): Member[] => {
  return [...members].sort((a, b) => {
    // Apply panel hierarchy ONLY if panel === 'all'
    if (panel === "all") {
      const panelPriorityA = getPanelPriority(a.panel);
      const panelPriorityB = getPanelPriority(b.panel);
      if (panelPriorityA !== panelPriorityB) {
        return panelPriorityA - panelPriorityB;
      }
    }

    const priorityA = getDesignationPriority(a.designation);
    const priorityB = getDesignationPriority(b.designation);
    if (priorityA !== priorityB) {
      return priorityA - priorityB;
    }

    const dA = a.designation || "";
    const dB = b.designation || "";
    if (dA !== dB) {
      return dA.localeCompare(dB);
    }

    return a.name.localeCompare(b.name);
  });
};
