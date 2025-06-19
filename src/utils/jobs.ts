export interface Job {
  id: number;
  company: string;
  position: string;
  companyImage: string;
  location: string;
  salary: string;
  type: "Full Time" | "Part Time" | "Contract" | "Internship";
  workMode: "On Site" | "Remote" | "Hybrid";
  experience?: string;
  skills?: string[];
  description: string;
  responsibilities?: string[];
}

export const jobsData = [
  {
    id: 1,
    company: "BAT Bangladesh",
    position: "Executive - Operations",
    companyImage:
      "https://ik.imagekit.io/byifopar1n/companies/bat.png?updatedAt=1750312107569",
    location: "Dhaka",
    type: "Full Time",
    workMode: "On Site",
    description:
      "Join our operations team to manage daily store operations and drive business growth. You will be responsible for overseeing inventory management, ensuring customer satisfaction, and leading a team to achieve sales targets. This role requires strong leadership skills, attention to detail, and a passion for retail.",
    responsibilities: [
      "Oversee daily store operations and ensure smooth functioning",
      "Manage inventory levels and coordinate with supply chain team",
      "Monitor sales performance and implement strategies to achieve targets",
      "Lead and motivate team members to deliver excellent customer service",
      "Ensure compliance with company policies and procedures",
      "Handle customer complaints and resolve issues promptly",
      "Prepare daily, weekly, and monthly operational reports",
    ],
    skills: [
      "Operations Management",
      "Team Leadership",
      "Inventory Management",
      "Customer Service",
      "Problem Solving",
    ],
  },
  {
    id: 2,
    company: "Link3 Technologies Limited",
    position: "Sales & Marketing Internship",
    companyImage:
      "https://ik.imagekit.io/byifopar1n/companies/link3.png?updatedAt=1750312111567",
    location: "Dhaka",
    type: "Full Time",
    workMode: "On Site",
    description:
      "We are looking for motivated and enthusiastic Sales & Marketing Interns to join our team! This is an excellent opportunity for individuals who are eager to build strong communication skills, engage with customers, gain hands-on experience in sales, and thrive in a fast-paced work environment.",
    responsibilities: [
      "Assist the telesales team with outbound calls to potential customers",
      "Support lead generation and follow up with customers",
      "Maintain and update customer databases",
      "Learn and apply effective sales techniques",
      "Provide feedback and insights to improve customer engagement",
    ],
    requirements: [
      "Strong communication and interpersonal skills",
      "A positive attitude and a willingness to learn",
      "All academic courses must be completed, except for the internship",
      "BBA/MBA students with a major in Marketing",
    ],
    skills: [],
    recruiter_email: "jarin.anjum@link3.net",
    recruiting_url: "",
  },
  {
    id: 3,
    company: "BAT Bangladesh",
    position: "Executive - Operations",
    companyImage:
      "https://ik.imagekit.io/byifopar1n/companies/bat.png?updatedAt=1750312107569",
    location: "Dhaka",
    type: "Full Time",
    workMode: "On Site",
    description:
      "Join our operations team to manage daily store operations and drive business growth. You will be responsible for overseeing inventory management, ensuring customer satisfaction, and leading a team to achieve sales targets. This role requires strong leadership skills, attention to detail, and a passion for retail.",
    responsibilities: [
      "Oversee daily store operations and ensure smooth functioning",
      "Manage inventory levels and coordinate with supply chain team",
      "Monitor sales performance and implement strategies to achieve targets",
      "Lead and motivate team members to deliver excellent customer service",
      "Ensure compliance with company policies and procedures",
      "Handle customer complaints and resolve issues promptly",
      "Prepare daily, weekly, and monthly operational reports",
    ],
    requirements: [
      "Bachelor's degree in Business Administration or related field",
      "Minimum 2 years of experience in retail operations",
      "Strong leadership and team management skills",
      "Excellent communication and interpersonal skills",
      "Proficient in Microsoft Office Suite",
    ],
    skills: [
      "Operations Management",
      "Team Leadership",
      "Inventory Management",
      "Customer Service",
      "Problem Solving",
    ],
  },
];
