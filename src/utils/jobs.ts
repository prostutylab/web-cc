export const updateTextOfJobWorkMode = (workMode: string) => {
  switch (workMode) {
    case "onsite":
      return "On-Site";
    case "remote":
      return "Remote";
    case "hybrid":
      return "Hybrid";
    default:
      return workMode;
  }
};
export const updateTextOfJobType = (type: string) => {
  switch (type) {
    case "full_time":
      return "Full Time";
    case "part_time":
      return "Part Time";
    case "contract":
      return "Contract";
    case "internship":
      return "Internship";
    default:
      return type;
  }
};
