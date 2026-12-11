export const RESUME_FILE_NAME = "Chandan_Rajnath_Patel_Resume.pdf";
export const RESUME_PDF_URL = `${import.meta.env.BASE_URL}${RESUME_FILE_NAME}`;

export interface EducationEntry {
  qualification: string;
  institution: string;
  academicYear: string;
  grade: string;
}

export interface TechnicalSkillEntry {
  category: string;
  details: string;
}

export const resumeProfile = {
  name: "Chandan Rajnath Patel",
  address:
    "Raigad Society, Maharashtra Nagar, Mankhurd, Mumbai, Maharashtra 400088",
  email: "chandanpatel70901@gmail.com",
  phone: "+91 90821 83378",
  phoneHref: "tel:+919082183378",
  linkedin: "https://www.linkedin.com/in/chandan-patel-97a097351/",
  github: "https://github.com/Chandan983",
  education: [
    {
      qualification: "Bachelor of Science in Information Technology (BSc-IT)",
      institution: "Mumbai University",
      academicYear: "2024–2027",
      grade: "7.5*",
    },
  ] satisfies EducationEntry[],
  technicalSkills: [
    {
      category: "Python and Java",
      details:
        "Good understanding of Java with Data Structures & Algorithms (DSA) and Python.",
    },
    {
      category: "HTML, CSS and JavaScript",
      details:
        "Used for front-end design and connecting with backend services.",
    },
    {
      category: "CCNA",
      details:
        "Network Device Configuration, Network Access & Wireless, Basic Network Security, and IP Addressing & Routing.",
    },
    {
      category: "Other Skills",
      details:
        "SQL Database Management, Networking Fundamentals (TCP/IP, DNS, DHCP), and Linux & Windows Administration.",
    },
  ] satisfies TechnicalSkillEntry[],
  softSkills: [
    "Fast Learner",
    "Customer-centric",
    "Active Listener",
    "Team Player",
    "Problem Solving",
    "Critical Thinking",
    "Time Management",
    "Adaptability",
  ],
  declaration:
    "I hereby certify that the above given data are true and correct to the best of my knowledge.",
  place: "Mumbai",
};
