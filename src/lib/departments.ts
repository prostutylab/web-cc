// BUP departments a student can pick in the Talent Hub (CV) form.
// One list, used by the form and by the home page stat, so the number shown
// on the site always matches the options students can actually choose.
// Phase 6 will also use it for recruiter filters.
export const BUP_DEPARTMENTS = [
  "Department of Business Administration - General",
  "Department of Business Administration in Finance & Banking",
  "Department of Business Administration in Accounting & Information Systems",
  "Department of Business Administration in Management Studies",
  "Department of Business Administration in Marketing",
  "Department of Economics",
  "Department of English",
  "Department of Public Administration",
  "Department of Sociology",
  "Department of Development Studies",
  "Department of Disaster Management & Resilience (DMR)",
  "Department of Information and Communication Technology (ICT)",
  "Department of Computer Science and Engineering (CSE)",
  "Environmental Science",
  "Department of International Relations (IR)",
  "Department of Law",
  "Department of Mass Communication & Journalism (MC&J)",
  "Department of Peace, Conflict & Human Rights (PCHR)",
] as const;

export const DEPARTMENT_COUNT = BUP_DEPARTMENTS.length;
