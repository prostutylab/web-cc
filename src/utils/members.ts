import { Member } from "@/types";
import { getDesignationPriority, getPanelPriority } from "@/lib/members";

export const sortMembersByDesignation = (
  members: Member[],
  panel: string = "all"
): Member[] => {
  return [...members].sort((a, b) => {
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
