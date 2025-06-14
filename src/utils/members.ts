import { Member } from "@/app/members/page";

const getDesignationPriority = (designation: string | null): number => {
  if (!designation) return 1000;

  const lowerDesignation = designation.toLowerCase();
  console.log(lowerDesignation);

  if (lowerDesignation === "president") return 1;

  if (lowerDesignation.startsWith("general secretary")) return 2;
  if (lowerDesignation.includes("vice")) return 3;
  if (lowerDesignation.startsWith("head of")) return 3;
  if (lowerDesignation.includes("director")) return 4;
  if (lowerDesignation.includes("secretary")) return 5;
  if (lowerDesignation.includes("treasurer")) return 6;
  if (lowerDesignation.includes("manager")) return 7;
  if (lowerDesignation.includes("coordinator")) return 8;
  if (lowerDesignation.includes("officer")) return 9;
  //for advisory panel
  if (lowerDesignation.includes("chief patron")) return 1;
  if (lowerDesignation.includes("chief advisor")) return 2;
  if (lowerDesignation.includes("advisor")) return 3;
  if (lowerDesignation.includes("moderator")) return 4;

  return 100;
};

// Client-side sorting function for members
export const sortMembersByDesignation = (members: Member[]): Member[] => {
  return [...members].sort((a, b) => {
    const priorityA = getDesignationPriority(a.designation);
    const priorityB = getDesignationPriority(b.designation);

    // First sort by priority
    if (priorityA !== priorityB) {
      return priorityA - priorityB;
    }

    // If same priority, sort alphabetically by designation
    const designationA = a.designation || "";
    const designationB = b.designation || "";
    if (designationA !== designationB) {
      return designationA.localeCompare(designationB);
    }

    // If same designation, sort by name
    return a.name.localeCompare(b.name);
  });
};
