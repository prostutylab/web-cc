import { Member } from "@/types";
import {
  getDesignationPriority,
  getPanelPriority,
  getSubExecutiveDepartment,
  getSubExecutiveRolePriority,
} from "@/lib/members";

const isSeniorExecutive = (designation: string | null): boolean =>
  designation?.toLowerCase().trim() === "senior executive";

const compareSubExecutive = (a: Member, b: Member): number => {
  const aIsSenior = isSeniorExecutive(a.designation);
  const bIsSenior = isSeniorExecutive(b.designation);
  if (aIsSenior && !bIsSenior) return 1;
  if (!aIsSenior && bIsSenior) return -1;

  const deptA = getSubExecutiveDepartment(a.designation);
  const deptB = getSubExecutiveDepartment(b.designation);
  const deptCmp = deptA.localeCompare(deptB);
  if (deptCmp !== 0) return deptCmp;

  const roleA = getSubExecutiveRolePriority(a.designation);
  const roleB = getSubExecutiveRolePriority(b.designation);
  if (roleA !== roleB) return roleA - roleB;

  return a.name.localeCompare(b.name);
};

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

    // Sub-executive panel: sort by department (A→Z) then role level
    if (a.panel === "sub_executive" && b.panel === "sub_executive") {
      return compareSubExecutive(a, b);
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
